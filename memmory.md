{
  "__MEMMORY_VERSION__": "1.0",
  "__PROJECT__": "NodeLab",
  "__CONTEXT__": "The operating system for electronics engineering collaboration. Merging Git-like version control with deterministic hardware intelligence (ERC/DRC). Designed to be offline-first, event-driven, and capable of spatially-aware PCB reviews. It replaces GitHub for hardware engineers by natively understanding schematics, netlists, and PCB layouts.",
  "__AUTHORITY__": "Principal Engineering Council",
  "state": {
    "completed_phases": ["Phase 2.5 (NEE)", "Phase 3 (ML Layer)", "Phase 5.1-5.4 (Constitution Schema)", "Phase 1-12 (Master Optimization Audit)", "Frontend UX Elevation", "Backend 10k Scale (HA)"],
    "subsystems": {
      "api": { "lang": "Go", "framework": "chi", "db_driver": "pgxpool/sqlc", "port": 8080, "status": "Fortified & Injected", "ha_features": ["PgBouncer Configured", "NATS JetStream", "MinIO S3 Storage"] },
      "core_cli": { "lang": "Go", "binary": "nl.exe", "features": ["init", "wire", "branch", "log", "checkout", "push"], "status": "Legacy purged. Cloud sync scaffolded." },
      "web_ux": { "lang": "TypeScript", "framework": "Next.js", "style": "Vanilla CSS (glassmorphism, dark-mode)", "animation": "GSAP", "layout": "Persistent Sidebar, Command Palette", "status": "UI/UX Elevated" },
      "nee": { "lang": "Python", "framework": "FastAPI", "parser": "SubprocessKiCadParser", "skills_used": ["kicad-cli"], "status": "Deterministic BOM extraction active", "ha_features": ["Celery/Redis Async Workers"] },
      "db": { "type": "PostgreSQL", "schema": ["users", "engineering_profiles", "organizations", "teams", "repositories", "releases", "issues", "engineering_reviews", "discussions", "wiki_pages"] }
    },
    "agent_skills_installed": ["electronics-sourcing", "kicad-cli", "platformio"]
  },
  "directives": [
    "NEF (NodeLab Elevation Framework)",
    "Deterministic engineering outranks AI",
    "Domain-Driven Design",
    "Scale to 10k users"
  ]
}
