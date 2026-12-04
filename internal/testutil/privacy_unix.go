//go:build !windows

// Package testutil verifies native filesystem protections in platform regressions.
package testutil

import (
	"os"
	"path/filepath"
	"testing"
)

// Private verifies the Unix mode of an app-created file or directory.
func Private(t *testing.T, path string, mode os.FileMode) {
	t.Helper()
	info, err := os.Stat(path)
	if err != nil {
		t.Fatal(err)
	}
	if info.Mode().Perm() != mode {
		t.Fatalf("private permissions: %v, want %v", info.Mode().Perm(), mode)
	}
}

// DenyRead makes a generated file or directory unreadable until test cleanup.
func DenyRead(t *testing.T, path string) {
	t.Helper()
	original, err := os.Stat(path)
	if err != nil {
		t.Fatal(err)
	}
	if err := os.Chmod(path, 0000); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		if err := os.Chmod(path, original.Mode().Perm()); err != nil {
			t.Error(err)
		}
	})
}

// DenyWrite prevents creating files in a generated directory until cleanup.
func DenyWrite(t *testing.T, path string) {
	t.Helper()
	if err := os.Chmod(path, 0500); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		if err := os.Chmod(path, 0700); err != nil {
			t.Error(err)
		}
	})
}

// DenyDelete prevents removal of a generated file until test cleanup.
func DenyDelete(t *testing.T, path string) {
	t.Helper()
	DenyWrite(t, filepath.Dir(path))
}
