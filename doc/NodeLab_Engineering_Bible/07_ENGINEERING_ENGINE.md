# 07 ENGINEERING ENGINE
> NodeLab Engineering Bible

## Purpose
Defines the NodeLab Engineering Engine (NEE), the central intelligence orchestrator that enforces deterministic hardware reasoning.

## Goals
- Complete isolation from the Go backend.
- Python ecosystem for advanced graph algorithms.
- Pluggable parser architecture for `.kicad_sch`, `.sch`, etc.

## Architecture
The NEE resides in `services/engineering/` and is exposed via FastAPI.
- **Parsers**: Translate proprietary CAD formats into the canonical `CircuitGraph`.
- **Rules Engine**: Applies deterministic physics (e.g., Ohm's law, floating pin detection).
- **Planner (Feedback Loop)**: Acts as the intelligence orchestrator. It executes a bounded reasoning loop: Observe -> Parse -> Plan -> Execute -> Evaluate -> Score.

## Confidence Threshold
The NEE uses a Confidence Engine. If a decision lacks the necessary confidence threshold, NEE will programmatically invoke simulators, query the Knowledge Graph, or trigger the ML Subsystem to gather more evidence, strictly avoiding infinite hallucination loops.

## Status
Approved v1.0
