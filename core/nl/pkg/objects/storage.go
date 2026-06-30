package objects

import (
	"bytes"
	"compress/zlib"
	"crypto/sha256"
	"fmt"
	"io"
	"os"
	"path/filepath"
)

// Object represents a data blob to be stored in CAS
type Object struct {
	Type    string
	Size    int64
	Content []byte
}

// HashAndWrite takes an object, calculates its SHA-256, compresses it, 
// and writes it to the .nlab/objects directory
func HashAndWrite(repoPath string, objType string, content []byte) (string, error) {
	// 1. Format the object: "type size\x00content"
	// This matches Git's format which is robust
	header := fmt.Sprintf("%s %d\x00", objType, len(content))
	fullData := append([]byte(header), content...)

	// 2. Calculate SHA-256
	hasher := sha256.New()
	hasher.Write(fullData)
	hashBytes := hasher.Sum(nil)
	hashString := fmt.Sprintf("%x", hashBytes)

	// 3. Directory structure (first 2 chars = dir, rest = filename)
	dirName := hashString[:2]
	fileName := hashString[2:]
	objectDir := filepath.Join(repoPath, ".nlab", "objects", dirName)

	if err := os.MkdirAll(objectDir, 0755); err != nil {
		return "", fmt.Errorf("failed to create object directory: %w", err)
	}

	objectPath := filepath.Join(objectDir, fileName)

	// Check if it already exists to avoid redundant writes
	if _, err := os.Stat(objectPath); err == nil {
		return hashString, nil // Object already exists
	}

	// 4. Compress and write
	var b bytes.Buffer
	w := zlib.NewWriter(&b)
	if _, err := w.Write(fullData); err != nil {
		return "", fmt.Errorf("failed to compress object: %w", err)
	}
	w.Close()

	if err := os.WriteFile(objectPath, b.Bytes(), 0444); err != nil { // read-only
		return "", fmt.Errorf("failed to write object file: %w", err)
	}

	return hashString, nil
}

// ReadObject reads an object from the CAS by its hash
func ReadObject(repoPath string, hashString string) (*Object, error) {
	if len(hashString) < 4 {
		return nil, fmt.Errorf("hash too short")
	}

	dirName := hashString[:2]
	fileName := hashString[2:]
	objectPath := filepath.Join(repoPath, ".nlab", "objects", dirName, fileName)

	compressedData, err := os.ReadFile(objectPath)
	if err != nil {
		return nil, fmt.Errorf("failed to read object file: %w", err)
	}

	b := bytes.NewReader(compressedData)
	r, err := zlib.NewReader(b)
	if err != nil {
		return nil, fmt.Errorf("failed to create zlib reader: %w", err)
	}
	defer r.Close()

	uncompressedData, err := io.ReadAll(r)
	if err != nil {
		return nil, fmt.Errorf("failed to uncompress object: %w", err)
	}

	// Parse header
	nullIdx := bytes.IndexByte(uncompressedData, 0)
	if nullIdx == -1 {
		return nil, fmt.Errorf("malformed object: missing null byte")
	}

	header := string(uncompressedData[:nullIdx])
	var objType string
	var size int64
	if _, err := fmt.Sscanf(header, "%s %d", &objType, &size); err != nil {
		return nil, fmt.Errorf("malformed object header: %w", err)
	}

	return &Object{
		Type:    objType,
		Size:    size,
		Content: uncompressedData[nullIdx+1:],
	}, nil
}
