import os
from celery import Celery
from services.engineering.parser.kicad import SubprocessKiCadParser
from services.engineering.rules.validators import FloatingPinValidator, ResistorValueValidator

redis_url = os.getenv("REDIS_URL", "redis://localhost:6379/0")

celery_app = Celery(
    "nodelab_engineering",
    broker=redis_url,
    backend=redis_url,
)

celery_app.conf.update(
    task_serializer="json",
    accept_content=["json"],
    result_serializer="json",
    timezone="UTC",
    enable_utc=True,
)

@celery_app.task(name="analyze_circuit_task")
def analyze_circuit_task(filepath: str) -> dict:
    """Asynchronous background task to run KiCad CLI parsing and validation."""
    parser = SubprocessKiCadParser()
    graph = parser.parse(filepath)

    rules = [
        FloatingPinValidator(),
        ResistorValueValidator(),
    ]
    
    all_results = []
    for rule in rules:
        results = rule.evaluate(graph)
        all_results.extend(results)

    # Convert results to dicts for JSON serialization
    serialized_results = [{"rule_id": r.rule_id, "status": r.status.value, "message": r.message, "component_id": r.component_id} for r in all_results]
    
    return {
        "status": "success",
        "filepath": filepath,
        "results": serialized_results
    }
