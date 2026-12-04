package engine

import (
	"bamboo/internal/datafile"
	"bamboo/internal/fixtures"
	"context"
	"errors"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"testing"
	"time"
)

func probeEngine(t *testing.T) (*Engine, string) {
	t.Helper()
	dir := t.TempDir()
	if err := fixtures.Generate(dir, true); err != nil {
		t.Fatal(err)
	}
	e := New()
	t.Cleanup(e.Close)
	return e, dir
}

func TestEdgeProbeFilesAndValues(t *testing.T) {
	e, dir := probeEngine(t)
	ctx := context.Background()
	for _, name := range []string{"empty.parquet", "special.parquet", "orders.parquet", "million.parquet"} {
		f, err := e.Open(ctx, filepath.Join(dir, name))
		if err != nil {
			t.Fatalf("open %s: %v", name, err)
		}
		q := "SELECT * FROM data"
		if name == "million.parquet" {
			q = "SELECT count(*) FROM data"
		}
		r, err := e.Query(ctx, Request{SQL: q, Limit: 100})
		if err != nil {
			t.Fatalf("query %s: %v", name, err)
		}
		if name == "empty.parquet" && (len(r.Rows) != 0 || len(r.Columns) != 2) {
			t.Fatalf("empty %+v", r)
		}
		if name == "million.parquet" && *r.Rows[0][0] != "1000000" {
			t.Fatal(r.Rows)
		}
		_ = f
	}
	special, err := e.Open(ctx, filepath.Join(dir, "special.parquet"))
	if err != nil {
		t.Fatal(err)
	}
	r, err := e.Query(ctx, Request{SQL: "SELECT nested, bytes, html, formula, exact_decimal, precise_time FROM data", Limit: 1})
	if err != nil || len(r.Rows) != 1 {
		t.Fatal(r, err)
	}
	if r.Rows[0][0] == nil || !strings.Contains(*r.Rows[0][0], "竹子") || r.Rows[0][1] == nil {
		t.Fatalf("special values %+v", r.Rows[0])
	}
	_ = special
}

func TestEdgeProbeRejects(t *testing.T) {
	e, dir := probeEngine(t)
	ctx := context.Background()
	cases := []struct{ name, content string }{
		{"fake.parquet", "not parquet"},
		{"truncated.parquet", "PAR1"},
		{"empty.parquet.bin", ""},
	}
	for _, tc := range cases {
		path := filepath.Join(dir, tc.name)
		if err := os.WriteFile(path, []byte(tc.content), 0600); err != nil {
			t.Fatal(err)
		}
		if _, err := e.Open(ctx, path); err == nil {
			t.Fatalf("accepted %s", tc.name)
		}
	}
	if _, err := e.Open(ctx, dir); err == nil {
		t.Fatal("accepted directory")
	}
	if _, err := e.Open(ctx, filepath.Join(dir, "orders.csv")); err == nil {
		t.Fatal("accepted missing file")
	}
	if _, err := e.Open(ctx, "orders.parquet"); err == nil {
		t.Fatal("accepted relative path")
	}
	if _, err := e.Open(ctx, filepath.Join(dir, "orders*.parquet")); err == nil {
		t.Fatal("accepted glob")
	}
	if _, err := e.Query(ctx, Request{SQL: "SELECT * FROM data", Limit: 0}); err == nil {
		t.Fatal("accepted zero limit")
	}
	if _, err := e.Query(ctx, Request{SQL: "SELECT * FROM data", Limit: 501}); err == nil {
		t.Fatal("accepted 501 limit")
	}
}

func TestEdgeProbeTextAndNames(t *testing.T) {
	e, dir := probeEngine(t)
	ctx := context.Background()
	name := "odd 'name.tsv"
	if runtime.GOOS != "windows" {
		name = "odd 'name\n.tsv"
	}
	tsv := filepath.Join(dir, name)
	body := "id\tvalue\n1\t\"a\tb\"\n2\t竹子\n3\t" + strings.Repeat("x", 70000) + "\n"
	if err := os.WriteFile(tsv, []byte(body), 0600); err != nil {
		t.Fatal(err)
	}
	if _, err := e.Open(ctx, tsv); err != nil {
		t.Fatal(err)
	}
	if _, err := e.Query(ctx, Request{SQL: "SELECT * FROM data", Limit: 10}); err == nil {
		t.Fatal("accepted oversized quoted cell")
	}
	bad := filepath.Join(dir, "bad.tsv")
	if err := os.WriteFile(bad, []byte("id\tv\n1\t\xff\xfe\n"), 0600); err != nil {
		t.Fatal(err)
	}
	if _, err := e.Open(ctx, bad); err == nil {
		t.Fatal("accepted invalid UTF-8")
	}
	tooBig := filepath.Join(dir, "big.tsv")
	if err := os.WriteFile(tooBig, []byte("id\tv\n1\t"+strings.Repeat("x", 70000)+"\n"), 0600); err != nil {
		t.Fatal(err)
	}
	if _, err := e.Open(ctx, tooBig); err != nil {
		t.Fatal(err)
	}
	if _, err := e.Query(ctx, Request{SQL: "SELECT * FROM data", Limit: 10}); err == nil {
		t.Fatal("accepted oversized cell")
	}
}

func TestEdgeProbeStaleAndScoped(t *testing.T) {
	e, dir := probeEngine(t)
	ctx := context.Background()
	path := filepath.Join(dir, "orders.parquet")
	if _, err := e.Open(ctx, path); err != nil {
		t.Fatal(err)
	}
	other := filepath.Join(dir, "other.parquet")
	if err := os.WriteFile(other, []byte("PAR1broken"), 0600); err != nil {
		t.Fatal(err)
	}
	if err := os.Rename(other, path); err != nil {
		t.Fatal(err)
	}
	if _, err := e.Query(ctx, Request{SQL: "SELECT * FROM data", Limit: 1}); err == nil {
		t.Fatal("stale handle still queried after replacement")
	}
	if _, err := e.OpenScoped(ctx, path, func(string) (string, error) { return "", errors.New("outside") }); err == nil {
		t.Fatal("scoped resolver accepted invalid path")
	}
}

type fakeInfo struct{}

func (fakeInfo) Name() string       { return "x" }
func (fakeInfo) Size() int64        { return 0 }
func (fakeInfo) Mode() os.FileMode  { return 0 }
func (fakeInfo) ModTime() time.Time { return time.Time{} }
func (fakeInfo) IsDir() bool        { return false }
func (fakeInfo) Sys() any           { return "not-stat" }

func TestEdgeIdentityAndGate(t *testing.T) {
	if id, ok := localIdentity(nil, nil); ok || id != "" {
		t.Fatal(id, ok)
	}
	file, err := os.CreateTemp(t.TempDir(), "identity-*")
	if err != nil {
		t.Fatal(err)
	}
	if err := file.Close(); err != nil {
		t.Fatal(err)
	}
	if id, ok := localIdentity(file, fakeInfo{}); ok || id != "" {
		t.Fatal(id, ok)
	}
	e := New()
	defer e.Close()
	e.gate <- struct{}{}
	if _, err := e.QueryWorkspace(context.Background(), Request{SQL: "SELECT 1", Limit: 1}, func(string) (string, error) { return "", nil }); err == nil {
		t.Fatal("gate bypassed")
	}
	<-e.gate
}

func TestEdgeTextOptionsFailure(t *testing.T) {
	e := New()
	defer e.Close()
	e.SetTextOptionsResolver(func(string) (datafile.TextOptions, error) { return datafile.TextOptions{}, errors.New("bad options") })
	path := filepath.Join(t.TempDir(), "x.tsv")
	if err := os.WriteFile(path, []byte("a\n1\n"), 0600); err != nil {
		t.Fatal(err)
	}
	if _, err := e.Open(context.Background(), path); err == nil {
		t.Fatal("resolver error ignored")
	}
}

func TestEdgeDiskWatcherFailure(t *testing.T) {
	e, dir := probeEngine(t)
	ctx := context.Background()
	if _, err := e.Open(ctx, filepath.Join(dir, "million.parquet")); err != nil {
		t.Fatal(err)
	}
	if e.db == nil || e.db.tempDir == "" {
		t.Fatal("missing spill directory")
	}
	if err := os.WriteFile(filepath.Join(e.db.tempDir, "spill"), []byte("x"), 0600); err != nil {
		t.Fatal(err)
	}
	e.db.diskFree = func(string) (int64, error) { return 0, errors.New("disk unavailable") }
	done := make(chan error, 1)
	go func() {
		_, err := e.Query(ctx, Request{SQL: "SELECT sum(a.i*b.i) FROM range(1000000) a(i), range(1000000) b(i)", Limit: 1})
		done <- err
	}()
	select {
	case err := <-done:
		if err == nil || !strings.Contains(err.Error(), "free disk") {
			t.Fatal(err)
		}
		if _, err = e.Query(ctx, Request{SQL: "SELECT 1", Limit: 1}); err != nil {
			t.Fatal("recovery", err)
		}
	case <-time.After(5 * time.Second):
		t.Fatal("disk watcher did not stop query")
	}
}
