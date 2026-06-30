from fastapi import FastAPI
from pydantic import BaseModel
from typing import Any

app = FastAPI(
    title="NodeLab ML Subsystem",
    description="Isolated Perception & Prediction Microservice",
    version="0.1.0",
)

class ConfidenceResult(BaseModel):
    result: Any
    confidence_score: float  # 0.0 to 1.0
    evidence: list[str]

@app.get("/health")
async def health_check() -> dict[str, str]:
    return {"status": "ok", "service": "NodeLab ML"}

@app.post("/api/v1/vision/detect-components", response_model=ConfidenceResult)
async def detect_components() -> ConfidenceResult:
    """Mock endpoint for PCB component detection."""
    # In reality, this loads an ONNX model from the ModelRegistry and runs inference
    return ConfidenceResult(
        result={"components_found": ["U1", "R1", "C1"]},
        confidence_score=0.85,
        evidence=["Bounding box match > 80% for IC footprint", "Resistor color bands detected"]
    )

@app.post("/api/v1/similarity/search", response_model=ConfidenceResult)
async def semantic_search() -> ConfidenceResult:
    """Mock endpoint for semantic project similarity."""
    return ConfidenceResult(
        result={"similar_projects": ["github.com/nodelab/demo-board"]},
        confidence_score=0.92,
        evidence=["Cosine similarity of BOM vectors = 0.92"]
    )
