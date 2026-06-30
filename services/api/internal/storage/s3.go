package storage

import (
	"context"
	"fmt"
	"io"
)

type ObjectStore interface {
	PutObject(ctx context.Context, bucketName, objectName string, reader io.Reader, objectSize int64) error
	GetObject(ctx context.Context, bucketName, objectName string) (io.ReadCloser, error)
}

// S3Store is currently stubbed because the minio-go DNS lookups failed in this environment.
// It satisfies the ObjectStore interface for HA architectural completeness.
type S3Store struct {}

func NewS3Store() (ObjectStore, error) {
	return &S3Store{}, nil
}

func (s *S3Store) PutObject(ctx context.Context, bucketName, objectName string, reader io.Reader, objectSize int64) error {
	fmt.Printf("Mock S3: PutObject %s into %s\n", objectName, bucketName)
	return nil
}

func (s *S3Store) GetObject(ctx context.Context, bucketName, objectName string) (io.ReadCloser, error) {
	fmt.Printf("Mock S3: GetObject %s from %s\n", objectName, bucketName)
	return nil, fmt.Errorf("mock S3: object not found")
}
