# 12 CLI SPEC
> NodeLab Engineering Bible

## Purpose
Defines the primary developer interface for local hardware version control: the `nl` executable.

## Goals
- Familiar Git-like syntax.
- Extremely fast execution (compiled Go binary).
- Offline capability.

## Core Commands
- `nl init`: Initializes a `.nlab/` directory in a hardware project.
- `nl add`: Hashes and compresses modified schematics/PCBs into the CAS.
- `nl wire`: Creates a new topological snapshot (replaces `commit`).
- `nl push`: Synchronizes local wires and blobs with the NodeLab Cloud Gateway.
- `nl branch`: Manages hardware topologies.
- `nl review`: Invokes a local or remote call to the NEE for deterministic rule evaluation.

## Branding
The CLI must always be invoked as `nl`, intentionally distancing itself from Node.js conflicts while preserving the NodeLab identity.

## Status
Approved v1.0
