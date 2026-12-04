package privatefs

import (
	"os"
	"path/filepath"
)

// Replace writes to a private sibling and renames it over path only after a
// successful write, sync and close. The callback must leave the file open.
func Replace(path, pattern string, write func(*os.File) error) error {
	dir := filepath.Dir(path)
	if err := os.MkdirAll(dir, 0700); err != nil {
		return err
	}
	file, err := CreateTemp(dir, pattern)
	if err != nil {
		return err
	}
	defer os.Remove(file.Name())
	if err = write(file); err == nil {
		err = file.Sync()
	}
	closeErr := file.Close()
	if err != nil {
		return err
	}
	if closeErr != nil {
		return closeErr
	}
	return os.Rename(file.Name(), path)
}

// ReplaceBytes saves a complete serialized snapshot using Replace.
func ReplaceBytes(path, pattern string, body []byte) error {
	return Replace(path, pattern, func(file *os.File) error {
		_, err := file.Write(body)
		return err
	})
}
