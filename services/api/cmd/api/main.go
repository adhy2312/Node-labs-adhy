package main

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"os"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/nodelab/api/internal/db"
	"github.com/nodelab/api/internal/events"
	"github.com/nodelab/api/internal/handler"
	"github.com/nodelab/api/internal/mcp"
)

func main() {
	ctx := context.Background()
	
	// If running in MCP mode (via stdin/stdout)
	if len(os.Args) > 1 && os.Args[1] == "mcp" {
		dbURL := os.Getenv("DB_URL")
		if dbURL == "" {
			dbURL = "postgres://nodelab:nodelab_password@localhost:5432/nodelab_core?sslmode=disable"
		}
		pool, _ := pgxpool.New(ctx, dbURL)
		queries := db.New(pool)
		mcpServer := mcp.NewServer(queries)
		mcpServer.StartStdio()
		return
	}

	dbURL := os.Getenv("DB_URL")
	if dbURL == "" {
		dbURL = "postgres://nodelab:nodelab_password@localhost:5432/nodelab_core?sslmode=disable"
	}

	config, err := pgxpool.ParseConfig(dbURL)
	if err != nil {
		log.Fatalf("Unable to parse database URL: %v", err)
	}
	// Pool optimizations for PgBouncer / 10k users
	config.MaxConns = 100
	config.MinConns = 10

	pool, err := pgxpool.NewWithConfig(ctx, config)
	if err != nil {
		log.Fatalf("Unable to connect to database: %v", err)
	}
	defer pool.Close()

	// Initialize NATS Event Bus
	bus, err := events.NewNatsBus()
	if err != nil {
		log.Printf("Warning: NATS Event Bus failed to connect: %v", err)
	} else {
		defer bus.Close()
	}

	queries := db.New(pool)
	r := handler.SetupRoutes(queries, bus)

	srv := &http.Server{
		Addr:         ":8080",
		Handler:      r,
		ReadTimeout:  15 * time.Second,
		WriteTimeout: 15 * time.Second,
		IdleTimeout:  60 * time.Second,
	}

	fmt.Println("NodeLab Cloud API starting on :8080")
	if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
		log.Fatalf("Server failed to start: %v", err)
	}
}
