# 14 PLUGIN SDK
> NodeLab Engineering Bible

## Purpose
Defines how external developers can extend NodeLab's parsing and rule evaluation capabilities.

## Goals
- Allow third-party support for niche CAD formats.
- Allow enterprise teams to write custom, proprietary physics rules.

## Architecture
Plugins are injected into the Python NEE via a strict Protocol/Interface boundary.
- **Parser Plugins**: Implement `parse(filepath) -> CircuitGraph`.
- **Rule Plugins**: Implement `evaluate(graph) -> list[RuleResult]`.

## Deployment
Custom plugins are deployed via Python packages (`pip install my-nodelab-plugin`) and registered in the NEE `config.yaml`.

## Status
Draft v1.0
