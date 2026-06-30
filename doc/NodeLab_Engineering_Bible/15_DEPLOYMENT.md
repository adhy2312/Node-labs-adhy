# 15 DEPLOYMENT
> NodeLab Engineering Bible

## Purpose
Defines the container orchestration and deployment topology for NodeLab Cloud.

## Goals
- Infrastructure as Code (IaC).
- Scalable, highly available microservices.

## Architecture
NodeLab relies entirely on Docker orchestration.
1. **Local Dev**: Managed via `docker-compose.yml` (Postgres, Go API, Python NEE, Python ML, Next.js).
2. **Production**: Kubernetes (K8s).
   - Go Gateway scales horizontally based on CPU.
   - NEE scales horizontally based on job queues.
   - ML Subsystem requires GPU nodes (CUDA/TensorRT) for ONNX acceleration.

## Environment Variables
The platform strictly follows the 12-Factor App methodology. Configuration (Database URIs, API keys) is injected via environment variables.

## Status
Approved v1.0
