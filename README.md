# NodeLab
**The AI-Native Hardware Engineering Operating System**

NodeLab replaces GitHub for hardware engineers. It merges Git-like version control with deterministic hardware intelligence, a fully automated Agentic CI/CD pipeline, and live Supply Chain enrichment.

## Architecture
NodeLab is a distributed microservice architecture designed for 10,000+ concurrent engineers:
- **Frontend (Web UX):** Next.js 14, TailwindCSS, React Three Fiber (WebGL rendering).
- **Backend (API Gateway):** Go (chi), PostgreSQL, sqlc.
- **Message Broker:** NATS JetStream (for event-driven real-time sync).
- **Engineering Engine:** Python (Celery, FastAPI) running autonomous deterministic design rules.

## Local Development (Docker Compose)
To run the entire NodeLab stack locally for development:
```bash
docker-compose up -d --build
```
This will spin up Postgres, Redis, NATS, MinIO, the Go API (`:8080`), the Python Celery workers, and the Next.js Frontend (`:3000`).

## Enterprise Production Deployment (Kubernetes)
For production deployments, apply the included Kubernetes manifests:
```bash
kubectl apply -f k8s/
```
Ensure you have created the `nodelab-secrets` and `nodelab-config` resources in your cluster to provide Database URLs and API keys for the Supply Chain Workers (DigiKey/LCSC).

## Continuous Integration
NodeLab is equipped with a full GitHub Actions workflow (`.github/workflows/production.yml`) that will automatically run tests, build Docker images, and push them to the GitHub Container Registry (GHCR) on every push to `main`.

---
*Built according to the NodeLab Elevation Framework (NEF).*
