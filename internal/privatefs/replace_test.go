package privatefs

import (
	"errors"
	"os"
	"path/filepath"
	"testing"
)

func TestReplaceFailurePathsPreserveTarget(t *testing.T) {
	dir := t.TempDir()
	target := filepath.Join(dir, "settings.json")
	if err := os.WriteFile(target, []byte("old"), 0600); err != nil {
		t.Fatal(err)
	}
	if err := Replace(target, ".tmp-*", func(*os.File) error { return errors.New("write failed") }); err == nil {
		t.Fatal("write failure accepted")
	}
	if b, err := os.ReadFile(target); err != nil || string(b) != "old" {
		t.Fatal("target changed", string(b), err)
	}
	if err := Replace(target, ".tmp-*", func(f *os.File) error { f.Close(); return nil }); err == nil {
		t.Fatal("closed file accepted")
	}
	if b, _ := os.ReadFile(target); string(b) != "old" {
		t.Fatal("target changed after close failure")
	}
	os.Remove(target)
	if err := os.Mkdir(target, 0700); err != nil {
		t.Fatal(err)
	}
	if err := ReplaceBytes(target, ".tmp-*", []byte("new")); err == nil {
		t.Fatal("directory target replaced")
	}
	parent := filepath.Join(dir, "parent-file")
	if err := os.WriteFile(parent, []byte("x"), 0600); err != nil {
		t.Fatal(err)
	}
	if err := ReplaceBytes(filepath.Join(parent, "child"), ".tmp-*", []byte("x")); err == nil {
		t.Fatal("file parent accepted")
	}
	matches, _ := filepath.Glob(filepath.Join(dir, ".tmp-*"))
	if len(matches) != 0 {
		t.Fatal("temporary files leaked", matches)
	}
}
