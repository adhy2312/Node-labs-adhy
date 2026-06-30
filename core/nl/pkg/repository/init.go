package repository

import (
	"fmt"
	"os"
	"path/filepath"
)

// Init creates a new .nlab repository in the given path
func Init(targetPath string) error {
	nodeDir := filepath.Join(targetPath, ".nlab")

	// Check if already initialized
	if _, err := os.Stat(nodeDir); !os.IsNotExist(err) {
		return fmt.Errorf("nl repository already exists in %s", nodeDir)
	}

	// Directories to create
	dirs := []string{
		nodeDir,
		filepath.Join(nodeDir, "objects"),
		filepath.Join(nodeDir, "refs", "designs"),
		filepath.Join(nodeDir, "refs", "tags"),
		filepath.Join(nodeDir, "refs", "remotes"),
		filepath.Join(nodeDir, "hardware"),
		filepath.Join(nodeDir, "ai", "embeddings"),
		filepath.Join(nodeDir, "ai", "review_cache"),
		filepath.Join(nodeDir, "measurements", "oscilloscopes"),
		filepath.Join(nodeDir, "measurements", "thermals"),
	}

	for _, dir := range dirs {
		if err := os.MkdirAll(dir, 0755); err != nil {
			return fmt.Errorf("failed to create directory %s: %w", dir, err)
		}
	}

	// Create initial files
	files := map[string]string{
		filepath.Join(nodeDir, "HEAD"):        "ref: refs/designs/main\n",
		filepath.Join(nodeDir, "config"):      "[core]\n\trepositoryformatversion = 0\n",
		filepath.Join(nodeDir, "description"): "Unnamed NL hardware repository.\n",
	}

	for path, content := range files {
		if err := os.WriteFile(path, []byte(content), 0644); err != nil {
			return fmt.Errorf("failed to create file %s: %w", path, err)
		}
	}

	return nil
}
