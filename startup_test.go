package main

import (
	"errors"
	"os"
	"path/filepath"
	"testing"
)

func TestStartupHelpers(t *testing.T) {
	cwd, err := os.Getwd()
	if err != nil {
		t.Fatal(err)
	}
	if got := startupFile([]string{"bamboo", "--file", "relative.parquet"}); got != filepath.Join(cwd, "relative.parquet") {
		t.Fatal(got)
	}
	for _, args := range [][]string{{"bamboo"}, {"bamboo", "--workspace", "x"}, {"bamboo", "--file"}} {
		if got := startupFile(args); got != "" {
			t.Fatal(got)
		}
	}
	if got, err := startupConfig(func(string) string { return filepath.FromSlash("/custom/config") }, nil); err != nil || got != filepath.FromSlash("/custom/config") {
		t.Fatal(got, err)
	}
	if got, err := startupConfig(func(string) string { return "" }, func() (string, error) { return "/base", nil }); err != nil || got != filepath.FromSlash("/base/Bamboo") {
		t.Fatal(got, err)
	}
	if _, err := startupConfig(func(string) string { return "" }, func() (string, error) { return "", errors.New("no home") }); err == nil {
		t.Fatal("config error ignored")
	}
	mac := httpfsPath("/Applications/Bamboo.app/Contents/MacOS/Bamboo")
	if mac != filepath.FromSlash("/Applications/Bamboo.app/Contents/Resources/extensions/httpfs.duckdb_extension") {
		t.Fatal(mac)
	}
	other := httpfsPath("/opt/bamboo")
	if other != filepath.FromSlash("/opt/extensions/httpfs.duckdb_extension") {
		t.Fatal(other)
	}
}
