package handler

import (
	"encoding/json"
	"net/http"

	"github.com/go-chi/chi/v5"
	"github.com/nodelab/api/internal/db"
	"github.com/nodelab/api/internal/events"
)

type BOMHandler struct {
	Queries *db.Queries
	Bus     events.EventBus
}

type EnrichBOMRequest struct {
	CircuitID string `json:"circuit_id"`
}

func (h *BOMHandler) EnrichBOM(w http.ResponseWriter, r *http.Request) {
	projectID := chi.URLParam(r, "id")
	if projectID == "" {
		http.Error(w, "project id required", http.StatusBadRequest)
		return
	}

	var req EnrichBOMRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "invalid request body", http.StatusBadRequest)
		return
	}

	// In a real scenario, we would validate that the user has access to this project
	// and that the CircuitID belongs to the ProjectID.

	payload := map[string]interface{}{
		"project_id": projectID,
		"circuit_id": req.CircuitID,
		"action":     "enrich_bom",
	}
	
	payloadBytes, err := json.Marshal(payload)
	if err != nil {
		http.Error(w, "failed to marshal event payload", http.StatusInternalServerError)
		return
	}

	// Publish NATS event
	err = h.Bus.Publish("nodelab.bom.enrich.requested", payloadBytes)
	if err != nil {
		http.Error(w, "failed to publish event", http.StatusInternalServerError)
		return
	}

	w.WriteHeader(http.StatusAccepted)
	json.NewEncoder(w).Encode(map[string]string{
		"status": "processing",
		"message": "BOM enrichment job queued successfully",
	})
}
