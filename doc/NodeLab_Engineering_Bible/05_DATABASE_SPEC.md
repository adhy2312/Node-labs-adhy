# 05 DATABASE SPEC
> NodeLab Engineering Bible

## Purpose
Defines the PostgreSQL schema and data access patterns used by the NodeLab Cloud Gateway.

## Goals
- Compile-time type safety via `sqlc`.
- Complete denormalization avoidance.
- Ultra-high throughput.

## Overview
The NodeLab Cloud relies on a strict relational model to manage users, organizations, project metadata, and RBAC permissions. The actual hardware `.nl` blobs are stored in an S3-compatible backend, not directly in PostgreSQL.

## Core Schema
- **Users**: Authentication identities.
- **Organizations**: Group management.
- **Projects**: Central repository tracking (metadata only).
- **Wires**: Relational pointers to the remote `.nl` wire hashes (the DAG commits).
- **Permissions**: Strict matrix defining Read/Write/Admin per user/org/project.

## Data Access Layer
We reject heavy ORMs (like GORM). All queries are written in raw SQL in `.sql` files and compiled to strictly typed Go functions using `sqlc`.

## Status
Approved v1.0
