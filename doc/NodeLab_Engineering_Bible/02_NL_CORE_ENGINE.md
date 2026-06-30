# 02 NL CORE ENGINE
> NodeLab Engineering Bible

## Purpose
Defines the mechanics of the `.nl` version control engine, which serves as the local state manager and history DAG for NodeLab hardware projects.

## Goals
- Cryptographic integrity of hardware projects.
- Efficient delta storage via Content-Addressable Storage (CAS).
- Complete isolation from central servers (Git-like decentralization).

## Overview
The NL Core Engine operates entirely locally within the `.nlab/` directory of a hardware project. It is invoked via the `nl` CLI.

## Functional Requirements
- **Indexing (`nl add`)**: Hashes project files (schematics, PCBs, code) using SHA-256, compresses them via `zlib`, and stores them in `.nlab/objects/`.
- **Wiring (`nl wire`)**: Creates immutable snapshot objects pointing to a root Tree, tracking authorship, timestamp, and the parent Wire (analogous to a commit).
- **DAG Navigation**: Supports branching and merging of hardware states by traversing the acyclic graph of Wire objects.

## Data Model
- **Blob**: Raw compressed file content.
- **Tree**: Directory structure mapping filenames to Blob/Tree hashes.
- **Wire**: Snapshot metadata pointing to a root Tree and parent Wires.

## Status
Approved v1.0
