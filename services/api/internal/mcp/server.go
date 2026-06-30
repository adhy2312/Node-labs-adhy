package mcp

import (
	"bufio"
	"encoding/json"
	"fmt"
	"os"

	"github.com/nodelab/api/internal/db"
)

type Server struct {
	queries *db.Queries
}

func NewServer(queries *db.Queries) *Server {
	return &Server{queries: queries}
}

// StartStdio starts listening for JSON-RPC 2.0 messages over standard I/O
// This enables AI agents (like Antigravity) to communicate natively with NodeLab.
func (s *Server) StartStdio() {
	scanner := bufio.NewScanner(os.Stdin)
	for scanner.Scan() {
		line := scanner.Text()
		
		var req map[string]interface{}
		if err := json.Unmarshal([]byte(line), &req); err != nil {
			s.sendError(nil, -32700, "Parse error")
			continue
		}

		id := req["id"]
		method, ok := req["method"].(string)
		if !ok {
			s.sendError(id, -32600, "Invalid Request")
			continue
		}

		// Handle standard MCP discovery and tool execution
		switch method {
		case "initialize":
			s.sendResult(id, map[string]interface{}{
				"protocolVersion": "2024-11-05",
				"serverInfo": map[string]string{
					"name":    "nodelab-mcp",
					"version": "1.0.0",
				},
				"capabilities": map[string]interface{}{
					"tools": map[string]interface{}{},
				},
			})
		case "tools/list":
			s.sendResult(id, map[string]interface{}{
				"tools": []map[string]interface{}{
					{
						"name":        "get_repository_state",
						"description": "Returns the active real-time state of a NodeLab hardware repository.",
						"inputSchema": map[string]interface{}{
							"type": "object",
							"properties": map[string]interface{}{
								"repo_id": map[string]string{"type": "string"},
							},
							"required": []string{"repo_id"},
						},
					},
					{
						"name":        "get_pipeline_status",
						"description": "Returns the current Celery/DRC processing status.",
						"inputSchema": map[string]interface{}{
							"type": "object",
							"properties": map[string]interface{}{
								"task_id": map[string]string{"type": "string"},
							},
							"required": []string{"task_id"},
						},
					},
				},
			})
		case "tools/call":
			// Mock implementation for the feasibility prototype
			params, _ := req["params"].(map[string]interface{})
			name, _ := params["name"].(string)
			
			if name == "get_repository_state" {
				s.sendResult(id, map[string]interface{}{
					"content": []map[string]interface{}{
						{"type": "text", "text": "{\"status\":\"active\",\"drc\":\"passing\",\"active_users\":4}"},
					},
				})
			} else if name == "get_pipeline_status" {
				s.sendResult(id, map[string]interface{}{
					"content": []map[string]interface{}{
						{"type": "text", "text": "{\"status\":\"completed\",\"bottlenecks\":\"none\"}"},
					},
				})
			} else {
				s.sendError(id, -32601, "Method not found")
			}
		default:
			s.sendError(id, -32601, "Method not found")
		}
	}
}

func (s *Server) sendResult(id interface{}, result interface{}) {
	resp := map[string]interface{}{
		"jsonrpc": "2.0",
		"id":      id,
		"result":  result,
	}
	bytes, _ := json.Marshal(resp)
	fmt.Println(string(bytes))
}

func (s *Server) sendError(id interface{}, code int, message string) {
	resp := map[string]interface{}{
		"jsonrpc": "2.0",
		"id":      id,
		"error": map[string]interface{}{
			"code":    code,
			"message": message,
		},
	}
	bytes, _ := json.Marshal(resp)
	fmt.Println(string(bytes))
}
