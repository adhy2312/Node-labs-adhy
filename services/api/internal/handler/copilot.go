package handler

import (
	"encoding/json"
	"net/http"

	"github.com/nodelab/api/internal/db"
	"github.com/nodelab/api/internal/events"
)

type CopilotHandler struct {
	Queries *db.Queries
	Bus     events.EventBus
}

type CopilotRequest struct {
	Query string `json:"query"`
}

type CopilotResponse struct {
	Response string `json:"response"`
	Context  string `json:"context,omitempty"`
}

func (h *CopilotHandler) AskCopilot(w http.ResponseWriter, r *http.Request) {
	var req CopilotRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	// Phase 11 Mock Logic:
	// A real LLM would extract the part number from req.Query.
	// For now, we mock the extraction of "STM32G474" or similar hardware keywords.
	partNumber := "STM32G474RET6" // Hardcoded for this demo mock

	// Query the Engineering Knowledge Graph via SQLC
	// Retrieve semantic usage of the component across all circuits
	usageGraph, err := h.Queries.GetComponentUsageGraph(r.Context(), partNumber)
	if err != nil {
		// Just continue with mock response if nothing found
	}

	var contextString string
	if len(usageGraph) > 0 {
		contextString = "Found usage in repositories: "
		for _, u := range usageGraph {
			contextString += u.RepoName + " (Circuit: " + u.CircuitName + "), "
		}
	} else {
		contextString = "No usage found in database."
	}

	// Generate natural language mock response
	llmResponse := "I've checked the engineering knowledge graph. You have previously used the " + partNumber + " in the following projects: " + contextString + ". Note that this component's lifecycle status was recently marked as OBSOLETE by the Supply Chain agent. I recommend switching to the STM32G474RET6TR variant."

	// (Optional) Emit an event to NATS for asynchronous Python processing in a fully real system
	_ = h.Bus.Publish("nodelab.copilot.request", []byte(req.Query))

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(CopilotResponse{
		Response: llmResponse,
		Context:  contextString,
	})
}
