from pydantic import BaseModel, Field
from typing import Literal

class ModelMetadata(BaseModel):
    id: str
    name: str
    version: str
    task: Literal["vision", "classification", "prediction", "similarity", "recommendation"]
    input_schema: dict[str, str]
    output_schema: dict[str, str]
    accuracy: float | None = None
    precision: float | None = None
    recall: float | None = None
    f1_score: float | None = None
    training_dataset: str | None = None
    date_trained: str | None = None
    hardware_requirements: list[str] = Field(default_factory=list)
    supported_platforms: list[str] = Field(default_factory=list)
    changelog: str | None = None
    onnx_path: str

class ModelRegistry:
    """The central registry for all ONNX models used by the ML subsystem."""
    
    def __init__(self) -> None:
        self._models: dict[str, ModelMetadata] = {}

    def register(self, metadata: ModelMetadata) -> None:
        self._models[metadata.id] = metadata

    def get(self, model_id: str) -> ModelMetadata | None:
        return self._models.get(model_id)

    def list_models(self) -> list[ModelMetadata]:
        return list(self._models.values())

# Global registry instance
registry = ModelRegistry()
