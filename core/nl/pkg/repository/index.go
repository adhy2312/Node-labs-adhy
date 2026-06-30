package repository

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"

	"github.com/nodelab/nl/pkg/objects"
)

// Index represents the staging area
type Index struct {
	Entries map[string]objects.TreeEntry `json:"entries"`
}

// ReadIndex loads the index from .nlab/index
func ReadIndex(repoPath string) (*Index, error) {
	indexPath := filepath.Join(repoPath, ".nlab", "index")
	
	// If it doesn't exist, return empty index
	if _, err := os.Stat(indexPath); os.IsNotExist(err) {
		return &Index{Entries: make(map[string]objects.TreeEntry)}, nil
	}

	data, err := os.ReadFile(indexPath)
	if err != nil {
		return nil, fmt.Errorf("failed to read index: %w", err)
	}

	// Empty file case
	if len(data) == 0 {
		return &Index{Entries: make(map[string]objects.TreeEntry)}, nil
	}

	var idx Index
	if err := json.Unmarshal(data, &idx); err != nil {
		return nil, fmt.Errorf("failed to parse index: %w", err)
	}

	if idx.Entries == nil {
		idx.Entries = make(map[string]objects.TreeEntry)
	}

	return &idx, nil
}

// WriteIndex saves the index back to disk
func WriteIndex(repoPath string, idx *Index) error {
	indexPath := filepath.Join(repoPath, ".nlab", "index")
	
	data, err := json.MarshalIndent(idx, "", "  ")
	if err != nil {
		return fmt.Errorf("failed to marshal index: %w", err)
	}

	if err := os.WriteFile(indexPath, data, 0644); err != nil {
		return fmt.Errorf("failed to write index file: %w", err)
	}

	return nil
}

// AddFile stages a file into the index
func AddFile(repoPath string, filePath string) error {
	// 1. Read the file
	content, err := os.ReadFile(filePath)
	if err != nil {
		return fmt.Errorf("failed to read file %s: %w", filePath, err)
	}

	// 2. Hash and store it as a blob
	hash, err := objects.HashAndWrite(repoPath, "blob", content)
	if err != nil {
		return fmt.Errorf("failed to store blob: %w", err)
	}

	// 3. Get file info for mode
	info, err := os.Stat(filePath)
	if err != nil {
		return fmt.Errorf("failed to stat file: %w", err)
	}
	
	mode := fmt.Sprintf("%o", info.Mode())

	// 4. Update the index
	idx, err := ReadIndex(repoPath)
	if err != nil {
		return err
	}

	// Calculate path relative to repo
	relPath, err := filepath.Rel(repoPath, filePath)
	if err != nil {
		return fmt.Errorf("failed to calculate relative path: %w", err)
	}

	idx.Entries[relPath] = objects.TreeEntry{
		Mode: mode,
		Type: "blob",
		Hash: hash,
		Name: relPath, // Storing full relative path for now to keep tree building simple
	}

	return WriteIndex(repoPath, idx)
}
