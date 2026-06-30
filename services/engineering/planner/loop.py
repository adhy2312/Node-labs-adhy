import logging
from typing import Any, Protocol

logger = logging.getLogger("nee.planner")

class MLOracle(Protocol):
    def predict(self, task: str, payload: Any) -> dict[str, Any]: ...

class EngineeringFeedbackLoop:
    """
    The bounded reasoning loop. 
    It enforces that NEE improves answers through structured engineering iteration,
    rather than allowing uncontrolled self-modification.
    """
    
    def __init__(self, ml_client: MLOracle, max_iterations: int = 3, confidence_threshold: float = 0.90):
        self.ml_client = ml_client
        self.max_iterations = max_iterations
        self.confidence_threshold = confidence_threshold
        self.history: list[dict[str, Any]] = []

    def execute_reasoning_cycle(self, task: str, context: dict[str, Any]) -> dict[str, Any]:
        iteration = 0
        current_context = context.copy()

        while iteration < self.max_iterations:
            iteration += 1
            logger.info(f"--- Iteration {iteration} ---")
            
            # 1. Observe (Call ML Subsystem)
            ml_response = self.ml_client.predict(task, current_context)
            confidence = ml_response.get("confidence_score", 0.0)
            result = ml_response.get("result", {})
            evidence = ml_response.get("evidence", [])
            
            # Log observability
            self.history.append({
                "iteration": iteration,
                "confidence": confidence,
                "result": result,
                "evidence": evidence
            })

            # 2. Evaluate Confidence
            if confidence >= self.confidence_threshold:
                logger.info(f"Target confidence {self.confidence_threshold} met ({confidence}). Finalizing decision.")
                return {
                    "status": "success",
                    "final_result": result,
                    "iterations": iteration,
                    "confidence": confidence
                }
            
            logger.warning(f"Confidence {confidence} is below threshold {self.confidence_threshold}. Orchestrating deterministic fallback.")
            
            # 3. Plan & Execute Deterministic Rules
            # (In a real scenario, we run KVL/KCL, simulation, or query the Knowledge Graph here)
            # For this MVP, we simulate gathering more deterministic evidence.
            current_context["deterministic_hints"] = "Added strict physics boundary checks."
            
        return {
            "status": "budget_exceeded",
            "reason": "Max iterations reached without meeting confidence threshold.",
            "final_result": self.history[-1]["result"] if self.history else None,
            "best_confidence": max(h["confidence"] for h in self.history) if self.history else 0.0
        }
