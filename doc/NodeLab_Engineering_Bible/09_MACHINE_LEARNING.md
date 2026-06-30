# 09 MACHINE LEARNING
> NodeLab Engineering Bible

## Purpose
Defines the technical specifications for the Machine Learning Subsystem located in `services/ml/`.

## Goals
- Heavyweight Perception & Prediction microservice.
- 100% offline inference capability.
- No reliance on paid cloud AI APIs.

## Tech Stack
- **Language**: Python 3.13+
- **Inference Engine**: ONNX Runtime (CPU/GPU agnostic).
- **Frameworks**: PyTorch, OpenCV, scikit-learn.

## Model Registry
All models must be registered in the Model Registry (`services/ml/registry/`). The registry strictly tracks:
- Model Version
- Input/Output schemas
- Precision, Recall, F1 Scores
- Dataset Lineage
Unregistered or black-box models are strictly prohibited.

## Capabilities
- **PCB Vision**: Defect detection, component bounding boxes.
- **Similarity Engine**: Semantic vector search for finding similar BOMs or topologies.
- **Prediction**: EMI, thermal, and manufacturing risk estimation (returns probabilistic scores, not absolutes).

## Status
Approved v1.0
