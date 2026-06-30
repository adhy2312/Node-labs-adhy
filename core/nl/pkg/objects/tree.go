package objects

import (
	"encoding/json"
	"fmt"
)

// TreeEntry represents a single item (file or sub-directory) in a Tree
type TreeEntry struct {
	Mode string `json:"mode"`
	Type string `json:"type"` // "blob" or "tree"
	Hash string `json:"hash"`
	Name string `json:"name"`
}

// Tree represents a directory state
type Tree struct {
	Entries []TreeEntry `json:"entries"`
}

// WriteTree serializes the tree to JSON and writes it to the CAS database
func WriteTree(repoPath string, tree *Tree) (string, error) {
	data, err := json.Marshal(tree)
	if err != nil {
		return "", fmt.Errorf("failed to marshal tree: %w", err)
	}

	return HashAndWrite(repoPath, "tree", data)
}

// ReadTree reads a tree object from the CAS database
func ReadTree(repoPath string, hash string) (*Tree, error) {
	obj, err := ReadObject(repoPath, hash)
	if err != nil {
		return nil, fmt.Errorf("failed to read object: %w", err)
	}

	if obj.Type != "tree" {
		return nil, fmt.Errorf("object %s is not a tree (is %s)", hash, obj.Type)
	}

	var tree Tree
	if err := json.Unmarshal(obj.Content, &tree); err != nil {
		return nil, fmt.Errorf("failed to unmarshal tree: %w", err)
	}

	return &tree, nil
}
