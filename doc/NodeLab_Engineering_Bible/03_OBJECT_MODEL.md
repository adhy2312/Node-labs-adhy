# 03 OBJECT MODEL
> NodeLab Engineering Bible

## Purpose
Defines the canonical engineering structures used internally by NodeLab to represent electronic circuits in a computationally analyzable format.

## Goals
- Universal translation target for all proprietary CAD formats (KiCad, Altium, Eagle).
- Strictly typed via Pydantic/JSON Schema.
- Optimized for rapid graph traversal.

## Overview
Proprietary CAD files are essentially vector drawing formats. NodeLab's power comes from parsing these visual formats into a deterministic `CircuitGraph`.

## Data Model (`CircuitGraph`)
- **Component**: Represents a physical part (e.g., `id: comp_R1`, `reference: R1`, `value: 10k`). Contains a dictionary of `Pin` objects.
- **Pin**: Represents an electrical node on a component (e.g., `id: p1`, `electrical_type: passive`).
- **Net**: Represents the copper connections between pins (e.g., `id: net_vcc`, `name: +5V`). Contains a list of `Connection` objects linking back to specific `(component_id, pin_id)` tuples.

## Serialization
The Object Model must strictly serialize to JSON for transmission between the Python NEE, the Go Gateway, and the Next.js Frontend.

## Status
Approved v1.0
