package objects

import (
	"encoding/json"
	"fmt"
	"time"
)

// Wire represents a snapshot of the hardware project state
type Wire struct {
	Tree      string `json:"tree"`
	Parent    string `json:"parent,omitempty"`
	Author    string `json:"author"`
	Message   string `json:"message"`
	Timestamp int64  `json:"timestamp"`
}

// WriteWire serializes the wire object to JSON and writes it to the CAS database
func WriteWire(repoPath string, wire *Wire) (string, error) {
	data, err := json.MarshalIndent(wire, "", "  ")
	if err != nil {
		return "", fmt.Errorf("failed to marshal wire: %w", err)
	}

	return HashAndWrite(repoPath, "wire", data)
}

// ReadWire reads a wire object from the CAS database
func ReadWire(repoPath string, hash string) (*Wire, error) {
	obj, err := ReadObject(repoPath, hash)
	if err != nil {
		return nil, fmt.Errorf("failed to read object: %w", err)
	}

	if obj.Type != "wire" {
		return nil, fmt.Errorf("object %s is not a wire (is %s)", hash, obj.Type)
	}

	var wire Wire
	if err := json.Unmarshal(obj.Content, &wire); err != nil {
		return nil, fmt.Errorf("failed to unmarshal wire: %w", err)
	}

	return &wire, nil
}

// NewWire creates a new Wire object with the current timestamp
func NewWire(treeHash, parentHash, author, message string) *Wire {
	return &Wire{
		Tree:      treeHash,
		Parent:    parentHash,
		Author:    author,
		Message:   message,
		Timestamp: time.Now().Unix(),
	}
}
