# 06 API SPEC
> NodeLab Engineering Bible

## Purpose
Defines the architectural patterns for the Go `services/api` Cloud Gateway.

## Goals
- Maximum throughput via standard library `net/http`.
- Stateless authentication.
- Strict Domain-Driven Design separation.

## Overview
The API Gateway is the central router for the NodeLab cloud ecosystem. It is built in Go 1.22+ using `go-chi`.

## Architecture Layers
1. **Handlers (`internal/handler`)**: Responsible solely for HTTP transport, JSON parsing, and HTTP status codes.
2. **Services (`internal/service`)**: Contains pure business logic. Injects the database repository and NEE HTTP clients.
3. **Repositories (`internal/repository`)**: Contains the `sqlc` database implementation.

## Security
- **Authentication**: Stateless JSON Web Tokens (JWT) signed via ECDSA.
- **Middleware**: Standard stack including Request ID tracking, RealIP, Recovery, and strict structured logging.

## Status
Approved v1.0
