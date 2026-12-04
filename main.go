// Bamboo is a desktop workbench for local and cloud Parquet data.
package main

import (
	"bamboo/internal/cloudstorage"
	"bamboo/internal/engine"
	"bamboo/internal/updater"
	"bamboo/internal/workspace"
	"embed"
	"io/fs"
	"log"
	"os"
	"path/filepath"
	"runtime"

	"github.com/egoist/mygo"
)

//go:embed frontend/dist
var frontend embed.FS

var remoteStoreFactory = cloudstorage.New

func startupFile(args []string) string {
	if len(args) == 3 && args[1] == "--file" {
		path, _ := filepath.Abs(args[2])
		return path
	}
	return ""
}

func startupConfig(getenv func(string) string, userConfigDir func() (string, error)) (string, error) {
	if config := getenv("BAMBOO_CONFIG_DIR"); config != "" {
		return config, nil
	}
	base, err := userConfigDir()
	if err != nil {
		return "", err
	}
	return filepath.Join(base, "Bamboo"), nil
}

func httpfsPath(executable string) string {
	dir := filepath.Dir(executable)
	if filepath.Base(dir) == "MacOS" {
		return filepath.Join(dir, "..", "Resources", "extensions", "httpfs.duckdb_extension")
	}
	return filepath.Join(dir, "extensions", "httpfs.duckdb_extension")
}

func main() {
	mygo.App.SetName("Bamboo")
	e := engine.New()
	defer e.Close()
	initial := startupFile(os.Args)
	config, err := startupConfig(os.Getenv, os.UserConfigDir)
	if err != nil {
		log.Fatal(err)
	}
	if err := e.Configure(loadResources(config), nil); err != nil {
		log.Fatal(err)
	}
	executable, _ := os.Executable()
	extension := httpfsPath(executable)
	e.SetHTTPFS(extension)
	updates := updater.New()
	w := &Workbench{updates: updates, remote: remoteStoreFactory(config, cloudstorage.NewVault()), engine: e, initial: initial, dialogs: mygo.Dialog, folders: workspace.New(config), configDir: config}
	e.SetTextOptionsResolver(w.textOptions)
	configureSmokeDialogs(w)
	mygo.Theme.SetSource(loadAppearance(config))
	if len(os.Args) == 3 && os.Args[1] == "--workspace" {
		if _, err := w.useWorkspace(os.Args[2]); err != nil {
			log.Fatal(err)
		}
	}
	mygo.Bind(w)
	web, err := fs.Sub(frontend, "frontend/dist")
	if err != nil {
		log.Fatal(err)
	}
	mygo.SetFrontend(web)
	mygo.App.WhenReady(func() {
		display := loadDisplay(config)
		win := mygo.NewWindow(mygo.WindowOptions{Title: "Bamboo", Width: 1280, Height: 820, MinWidth: 700, MinHeight: 520, URL: "/", BackgroundColor: "light-dark(#ffffff, #262626)", Page: mygo.PageOptions{ZoomFactor: float64(display.ZoomPercent) / 100}})
		if runtime.GOOS == "darwin" {
			keepWindowInDock(mygo.App, win)
		}
		win.Page().OnWillNavigate(func(ev *mygo.NavigateEvent) { ev.PreventDefault() })
		win.Page().SetWindowOpenHandler(func(mygo.WindowOpenRequest) *mygo.WindowOptions { return nil })
		if os.Getenv("BAMBOO_SMOKE") == "" {
			if err := updates.Start(); err != nil {
				log.Printf("Automatic updates: %v", err)
			}
		}
		if os.Getenv("BAMBOO_SMOKE") != "" {
			go smoke(win)
		}
	})
	if err = mygo.App.Run(); err != nil {
		log.Fatal(err)
	}
}
