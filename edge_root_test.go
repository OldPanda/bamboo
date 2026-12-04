package main

import (
	"bamboo/internal/cloudstorage"
	"bamboo/internal/engine"
	"bamboo/internal/fixtures"
	"bamboo/internal/testutil"
	"bamboo/internal/workspace"
	"context"
	"os"
	"path/filepath"
	"runtime"
	"strconv"
	"strings"
	"testing"
)

func edgeWorkbench(t *testing.T) (*Workbench, *testDialogs, string, string) {
	t.Helper()
	dir := t.TempDir()
	config := t.TempDir()
	if err := fixtures.Generate(dir, false); err != nil {
		t.Fatal(err)
	}
	d := &testDialogs{}
	w := &Workbench{engine: engine.New(), dialogs: d, initial: filepath.Join(dir, "orders.parquet"), folders: workspace.New(config), configDir: config}
	w.engine.SetTextOptionsResolver(w.textOptions)
	t.Cleanup(w.engine.Close)
	return w, d, dir, config
}

func TestEdgeProfileTies(t *testing.T) {
	w, _, dir, _ := edgeWorkbench(t)
	ctx := context.Background()
	if _, err := w.OpenPath(ctx, filepath.Join(dir, "orders.parquet")); err != nil {
		t.Fatal(err)
	}
	if _, err := w.Query(ctx, engine.Request{SQL: "SELECT i%25 AS v FROM range(100) t(i)", Limit: 100}); err != nil {
		t.Fatal(err)
	}
	p, err := w.ProfileColumn(ctx, "v")
	if err != nil || p.Distinct != "25" || len(p.Values) != 20 {
		t.Fatal(p, err)
	}
	for i := 0; i < 20; i++ {
		if p.Values[i].Value == nil || *p.Values[i].Value != strconv.Itoa(i) {
			t.Fatalf("tie order at %d: %+v", i, p.Values)
		}
	}

}

func TestEdgeCorruptRestoreAndLibrary(t *testing.T) {
	w, _, dir, config := edgeWorkbench(t)
	ctx := context.Background()
	info, err := w.useWorkspace(dir)
	if err != nil {
		t.Fatal(err)
	}
	if _, err := w.OpenWorkspaceFile(ctx, info.Root, "orders.parquet"); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(config, "workspaces.json"), []byte("{bad"), 0600); err != nil {
		t.Fatal(err)
	}
	restored := &Workbench{folders: workspace.New(config)}
	r, err := restored.RestoreWorkspaces()
	if err != nil {
		t.Fatal(err)
	}
	if r.Warning == "" {
		t.Fatal("corrupt workspace state silently ignored")
	}
	if err := os.WriteFile(filepath.Join(config, "query-library.json"), []byte("{bad"), 0600); err != nil {
		t.Fatal(err)
	}
	if _, err := w.QueryLibrary(); err == nil {
		t.Fatal("corrupt query library accepted")
	}
	b, _ := os.ReadFile(filepath.Join(config, "query-library.json"))
	if string(b) != "{bad" {
		t.Fatal("corrupt library overwritten")
	}
}

func TestEdgeExportAndResources(t *testing.T) {
	w, d, dir, _ := edgeWorkbench(t)
	ctx := context.Background()
	if _, err := w.OpenPath(ctx, filepath.Join(dir, "orders.parquet")); err != nil {
		t.Fatal(err)
	}
	readPage(t, w, "SELECT * FROM data")
	d.path = filepath.Join(dir, "page.csv")
	if _, err := w.ExportPageAs(ctx, "csv"); err != nil {
		t.Fatal(err)
	}
	if _, err := w.ExportPageAs(ctx, "csv"); err == nil {
		t.Fatal("overwrote existing export")
	}
	if err := w.SetResources(engine.Resources{MemoryMiB: 128, TempGiB: 0, TimeoutSeconds: 30}); err != nil {
		t.Fatal(err)
	}
	if _, err := w.Query(ctx, engine.Request{SQL: "SELECT * FROM data", Limit: 100}); err != nil {
		t.Fatal(err)
	}
	if err := w.SetResources(engine.DefaultResources()); err != nil {
		t.Fatal(err)
	}
}

func TestEdgeWorkspaceEscapeAndLimits(t *testing.T) {
	root := t.TempDir()
	data := filepath.Join(root, "data")
	config := filepath.Join(root, "config")
	if err := fixtures.Generate(data, false); err != nil {
		t.Fatal(err)
	}
	w := &Workbench{engine: engine.New(), folders: workspace.New(config), configDir: config}
	defer w.engine.Close()
	if _, err := w.useWorkspace(data); err != nil {
		t.Fatal(err)
	}
	outside := filepath.Join(root, "outside.parquet")
	if err := os.WriteFile(outside, []byte("PAR1"), 0600); err != nil {
		t.Fatal(err)
	}
	if err := os.Symlink(outside, filepath.Join(data, "link.parquet")); err != nil {
		t.Skip(err)
	}
	if _, err := w.OpenWorkspaceFile(context.Background(), data, "link.parquet"); err == nil {
		t.Fatal("workspace symlink escape accepted")
	}
	if err := w.SaveWorkspaceQuery(data, "orders.parquet", strings.Repeat("x", 32769), ""); err == nil {
		t.Fatal("oversized query accepted")
	}
}

func TestEdgeWorkspaceBranches(t *testing.T) {
	w, _, dir, _ := edgeWorkbench(t)
	ctx := context.Background()
	if _, err := w.OpenWorkspaceFile(ctx, dir, "orders.parquet"); err == nil {
		t.Fatal("unopened workspace accepted")
	}
	if _, err := w.QueryWorkspace(context.Background(), dir, engine.Request{SQL: "SELECT 1", Limit: 1}); err == nil {
		t.Fatal("unopened workspace query accepted")
	}
	canceled, cancel := context.WithCancel(ctx)
	cancel()
	if _, err := w.QueryWorkspace(canceled, dir, engine.Request{SQL: "SELECT 1", Limit: 1}); err == nil {
		t.Fatal("canceled workspace query accepted")
	}
	w.opMu.Lock()
	if err := w.CloseWorkspace(dir); err == nil {
		t.Fatal("busy close accepted")
	}
	w.opMu.Unlock()
	if err := w.CloseWorkspace(dir); err == nil {
		t.Fatal("close of unopened workspace accepted")
	}
}

func TestEdgeRemoteRestoreWarning(t *testing.T) {
	config := t.TempDir()
	if err := os.WriteFile(filepath.Join(config, "r2-workspaces.json"), []byte("{bad"), 0600); err != nil {
		t.Fatal(err)
	}
	w := &Workbench{folders: workspace.New(config), remote: cloudstorage.New(config, nil)}
	r, err := w.RestoreWorkspaces()
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(r.Warning, "Cloud workspace") {
		t.Fatal(r.Warning)
	}
}

func TestEdgeCloseFileWriteFailure(t *testing.T) {
	if runtime.GOOS != "windows" && os.Geteuid() == 0 {
		t.Skip("root bypasses directory permissions")
	}
	root := t.TempDir()
	config := t.TempDir()
	w := &Workbench{engine: engine.New(), folders: workspace.New(config), configDir: config}
	defer w.engine.Close()
	if _, err := w.useWorkspace(root); err != nil {
		t.Fatal(err)
	}
	testutil.DenyWrite(t, config)
	if err := w.CloseFile(filepath.Join(root, "missing.parquet")); err == nil {
		t.Fatal("read-only settings accepted")
	}
}

func TestEdgeExportCleanupFailure(t *testing.T) {
	if runtime.GOOS != "windows" && os.Geteuid() == 0 {
		t.Skip("root bypasses directory permissions")
	}
	dir := t.TempDir()
	path := filepath.Join(dir, "out.csv")
	value := "x"
	err := writeFullExport(context.Background(), path, "csv", func(sink engine.RowSink) error {
		if err := sink([]engine.Column{{Name: "a"}}, nil); err != nil {
			return err
		}
		if err := sink([]engine.Column{{Name: "a"}}, []*string{&value}); err != nil {
			return err
		}
		matches, err := filepath.Glob(filepath.Join(dir, ".bamboo-export-partial-*"))
		if err != nil || len(matches) != 1 {
			t.Fatalf("expected one staged export, got %v: %v", matches, err)
		}
		testutil.DenyDelete(t, matches[0])
		return nil
	})
	if err == nil || !strings.Contains(err.Error(), "remove partial export") {
		t.Fatalf("expected partial cleanup error, got %v", err)
	}
}
