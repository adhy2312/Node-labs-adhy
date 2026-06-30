# 16 TESTING
> NodeLab Engineering Bible

## Purpose
Defines the rigid testing methodologies required to maintain NodeLab's 10-year lifespan directive.

## Goals
- Zero regressions in deterministic physics calculations.
- Verifiable AI precision.

## Test Boundaries
1. **NL Core & Cloud API (Go)**:
   - `go test` for unit testing CAS hashing, DAG traversal, and JWT auth.
2. **NEE (Python)**:
   - `pytest` for ensuring `CircuitGraph` integrity.
   - Every deterministic physics rule MUST have 100% test coverage against mock circuits.
3. **ML Subsystem (Python)**:
   - Benchmark tests required for Model Registry admission.
   - Precision and Recall tracking over validation datasets.

## CI/CD
GitHub Actions is used to gate all merges. A PR will fail if Go coverage < 85%, Python coverage < 90%, or if `mypy --strict` fails.

## Status
Approved v1.0
