# 01 SYSTEM ARCHITECTURE
> NodeLab Engineering Bible

## Purpose
This document outlines the macro-architecture of the entire NodeLab platform, detailing the strict boundaries between its four fundamental pillars.

## Goals
- Clean Architecture & Domain-Driven Design (DDD).
- Extreme scalability via stateless gateways.
- Strict isolation of machine learning heavy workloads from standard API routing.

## Overview
NodeLab operates on a four-pillar polyglot architecture orchestrated via Docker:

1. **NodeLab Core (`nl` Engine)**
   - Language: Go
   - Responsibility: The CLI (`nl push`, `nl wire`) and the local CAS (Content-Addressable Storage) object graph.
2. **NodeLab Cloud Gateway**
   - Language: Go (`go-chi`, `sqlc`)
   - Responsibility: High-speed API gateway, PostgreSQL interaction, RBAC, stateless JWT auth.
3. **NodeLab Engineering Engine (NEE)**
   - Language: Python (FastAPI, Pydantic)
   - Responsibility: Deterministic electronics rules (Ohm's Law, KVL/KCL), parsing ASTs, and the Engineering Feedback Loop.
4. **NodeLab ML Subsystem**
   - Language: Python (PyTorch, OpenCV, ONNX)
   - Responsibility: Computer vision, similarity search, risk prediction. Strictly acts as an oracle to NEE.

## Data Flow
Frontend (Next.js) -> REST/GraphQL -> Cloud Gateway (Go) -> REST -> NEE (Python) -> REST -> ML Subsystem (Python)

## Status
Approved v1.0
