package handler

import (
	"encoding/json"
	"net/http"

	"github.com/nodelab/api/internal/db"
	"github.com/nodelab/api/internal/events"
)

type RepoHandler struct {
	Queries *db.Queries
	Bus     events.EventBus
}

type CreateRepoRequest struct {
	Name        string `json:"name"`
	Description string `json:"description"`
	IsPrivate   bool   `json:"is_private"`
}

func (h *RepoHandler) CreateRepository(w http.ResponseWriter, r *http.Request) {
	var req CreateRepoRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	// Assuming a default owner ID for this POC (In production, extracted from JWT middleware)
	// We will pass NULL for owner_id/organization_id if not strictly required, or a mock UUID.
	// For now, we rely on the DB schema allowing nulls or we provide a valid UUID.
	// Let's just create it directly with sqlc.

	repo, err := h.Queries.CreateRepository(r.Context(), db.CreateRepositoryParams{
		Name:        req.Name,
		Description: req.Description,
		IsPrivate:   req.IsPrivate,
	})
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(repo)
}

func (h *RepoHandler) ListRepositories(w http.ResponseWriter, r *http.Request) {
	repos, err := h.Queries.ListRepositories(r.Context())
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(repos)
}
