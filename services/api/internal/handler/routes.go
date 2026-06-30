package handler

import (
	"net/http"
	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
	"github.com/nodelab/api/internal/db"
	"github.com/nodelab/api/internal/events"
)

// SetupRoutes configures all the routes for the API
func SetupRoutes(queries *db.Queries, bus events.EventBus) *chi.Mux {
	r := chi.NewRouter()

	// Standard middleware
	r.Use(middleware.RequestID)
	r.Use(middleware.RealIP)
	r.Use(middleware.Logger)
	r.Use(middleware.Recoverer)

	// API v1 group
	r.Route("/api/v1", func(r chi.Router) {
		r.Get("/health", HealthCheck)

		// WebRTC Spatial Sync Signaling
		r.HandleFunc("/ws/signaling", func(w http.ResponseWriter, r *http.Request) {
			// In production, upgrades HTTP to WebSocket and bridges to NATS subject
			w.WriteHeader(http.StatusSwitchingProtocols)
		})

		// User routes
		userHandler := &UserHandler{Queries: queries, Bus: bus}
		r.Post("/users", userHandler.CreateUser)
		r.Get("/users/{id}", userHandler.GetUser)

		// BOM routes
		bomHandler := &BOMHandler{Queries: queries, Bus: bus}
		r.Post("/projects/{id}/bom/enrich", bomHandler.EnrichBOM)
		// Copilot routes
		copilotHandler := &CopilotHandler{Queries: queries, Bus: bus}
		r.Post("/copilot/ask", copilotHandler.AskCopilot)

		// Repository routes
		repoHandler := &RepoHandler{Queries: queries, Bus: bus}
		r.Post("/repositories", repoHandler.CreateRepository)
		r.Get("/repositories", repoHandler.ListRepositories)
	})

	return r
}
