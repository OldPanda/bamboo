package main

import (
	"bamboo/internal/privatefs"
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
)

func loadLanguage(dir string) string {
	b, err := os.ReadFile(filepath.Join(dir, "language.json"))
	var saved struct {
		Language string `json:"language"`
	}
	if err != nil || len(b) > 256 || json.Unmarshal(b, &saved) != nil || saved.Language != "zh-CN" {
		return "en"
	}
	return saved.Language
}

// Language returns the saved interface language, defaulting to English.
func (w *Workbench) Language() string { return loadLanguage(w.configDir) }

// SetLanguage saves the interface language independently of data and appearance.
func (w *Workbench) SetLanguage(language string) error {
	if language != "en" && language != "zh-CN" {
		return errors.New("unsupported interface language")
	}
	if w.configDir == "" {
		return errors.New("could not save language")
	}
	if err := privatefs.ReplaceBytes(filepath.Join(w.configDir, "language.json"), ".language-*", []byte(`{"language":"`+language+`"}`)); err != nil {
		return errors.New("could not save language")
	}
	return nil
}

func (w *Workbench) languageText(english, chinese string) string {
	if w.Language() == "zh-CN" {
		return chinese
	}
	return english
}
