package workspace

import (
	"os"
	"path/filepath"
	"testing"
)

func TestEdgeUseRejectsNonFolders(t *testing.T) {
	dir := t.TempDir()
	s := New(t.TempDir())
	file := filepath.Join(dir, "file.parquet")
	if err := os.WriteFile(file, []byte("x"), 0600); err != nil {
		t.Fatal(err)
	}
	if _, err := s.Use(file); err == nil {
		t.Fatal("accepted file")
	}
	if _, err := s.Use(filepath.Join(dir, "missing")); err == nil {
		t.Fatal("accepted missing folder")
	}
	if _, err := s.Use(""); err == nil {
		t.Fatal("accepted empty path")
	}
	if _, err := s.List(dir, ".", 1000001); err == nil {
		t.Fatal("accepted huge offset")
	}
}
