# 13 SECURITY SPEC
> NodeLab Engineering Bible

## Purpose
Defines the zero-trust security model for the NodeLab platform.

## Goals
- Protect proprietary hardware IP (Intellectual Property).
- Secure inter-service communication.
- Strict Role-Based Access Control (RBAC).

## Authentication
- **User Authentication**: Managed via JWT (JSON Web Tokens) signed by the Cloud Gateway.
- **Service-to-Service**: The Go API, NEE, and ML subsystems communicate internally over a private Docker bridge network. External access to NEE/ML is strictly firewalled.

## Authorization
- Matrix-based RBAC enforced at the Go `service` layer.
- Granular permissions: View Schematic, Edit BOM, Approve Layout, Run Simulation.

## IP Protection
Because `.nl` objects are hashed via CAS, project states are immutable. NodeLab ensures that history cannot be maliciously rewritten without breaking cryptographic chain validation.

## Status
Approved v1.0
