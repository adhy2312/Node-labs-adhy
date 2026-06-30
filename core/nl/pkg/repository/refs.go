package repository

import (
	"fmt"
	"os"
	"path/filepath"
	"strings"
)

// ReadRef reads the wire hash that a reference points to (e.g., refs/designs/main)
func ReadRef(repoPath string, refName string) (string, error) {
	refPath := filepath.Join(repoPath, ".nlab", refName)
	data, err := os.ReadFile(refPath)
	if err != nil {
		if os.IsNotExist(err) {
			return "", nil // Branch doesn't exist yet (e.g., fresh repo)
		}
		return "", fmt.Errorf("failed to read ref %s: %w", refName, err)
	}
	return strings.TrimSpace(string(data)), nil
}

// UpdateRef updates a reference to point to a new wire hash
func UpdateRef(repoPath string, refName string, hash string) error {
	refPath := filepath.Join(repoPath, ".nlab", refName)
	dir := filepath.Dir(refPath)
	
	if err := os.MkdirAll(dir, 0755); err != nil {
		return fmt.Errorf("failed to create ref dir %s: %w", dir, err)
	}

	content := fmt.Sprintf("%s\n", hash)
	if err := os.WriteFile(refPath, []byte(content), 0644); err != nil {
		return fmt.Errorf("failed to update ref %s: %w", refName, err)
	}

	return nil
}

// GetHEAD reads the HEAD file and returns the ref it points to, or the raw hash
func GetHEAD(repoPath string) (string, bool, error) {
	headPath := filepath.Join(repoPath, ".nlab", "HEAD")
	data, err := os.ReadFile(headPath)
	if err != nil {
		return "", false, fmt.Errorf("failed to read HEAD: %w", err)
	}

	content := strings.TrimSpace(string(data))
	if strings.HasPrefix(content, "ref: ") {
		// It's a symbolic ref (e.g., ref: refs/designs/main)
		return strings.TrimPrefix(content, "ref: "), true, nil
	}
	// It's a detached HEAD (raw wire hash)
	return content, false, nil
}

// ResolveHEAD resolves the current HEAD to its actual wire hash
func ResolveHEAD(repoPath string) (string, error) {
	target, isSymRef, err := GetHEAD(repoPath)
	if err != nil {
		return "", err
	}

	if isSymRef {
		return ReadRef(repoPath, target)
	}
	return target, nil
}

// UpdateHEAD updates the HEAD file to point to a new ref or hash
func UpdateHEAD(repoPath string, target string, isSymRef bool) error {
	headPath := filepath.Join(repoPath, ".nlab", "HEAD")
	
	var content string
	if isSymRef {
		content = fmt.Sprintf("ref: %s\n", target)
	} else {
		content = fmt.Sprintf("%s\n", target)
	}

	if err := os.WriteFile(headPath, []byte(content), 0644); err != nil {
		return fmt.Errorf("failed to update HEAD: %w", err)
	}

	return nil
}
