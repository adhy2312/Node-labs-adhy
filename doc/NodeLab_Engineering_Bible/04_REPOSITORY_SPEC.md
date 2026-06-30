# 04 REPOSITORY SPEC
> NodeLab Engineering Bible

## Purpose
Defines the structure and protocol for synchronizing local `.nl` hardware repositories with the central NodeLab Cloud.

## Goals
- Secure, bandwidth-efficient syncing.
- Support for massively large hardware binary files (e.g., 3D step files, heavy PCB layouts).
- Zero-downtime conflict resolution mapping.

## Overview
Unlike standard Git which uses packfiles, NodeLab synchronizes objects by transmitting raw compressed hashes over gRPC/REST streams. The Cloud Gateway verifies object integrity via SHA-256 upon reception.

## Synchronization Protocol
1. **Handshake**: CLI sends current `Wire` hash to Cloud API.
2. **Diffing**: Cloud API calculates missing `Tree` and `Blob` hashes.
3. **Streaming**: CLI streams missing objects in chunks to the Cloud API.
4. **Validation**: Cloud API verifies object existence and checksums before updating the branch pointer.

## Status
Approved v1.0
