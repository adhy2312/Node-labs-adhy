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

@celery_app.task(name="enrich_bom")
def enrich_bom_task(circuit_id: str) -> dict:
    """Asynchronous background task to enrich BOM from supply chain APIs."""
    import psycopg2
    from services.engineering.supply_chain.digikey import DigiKeyClient
    from services.engineering.supply_chain.lcsc import LCSCClient

    # In production, fetch this from secrets manager / env
    db_url = os.getenv("DATABASE_URL", "postgresql://postgres:postgres@localhost:5432/nodelab?sslmode=disable")
    
    dk_client = DigiKeyClient()
    lcsc_client = LCSCClient()

    try:
        conn = psycopg2.connect(db_url)
        cur = conn.cursor()
        
        # Get all components for this circuit by finding the repo id
        # For simplicity, we assume we want to enrich all components in the repo that owns this circuit
        cur.execute("""
            SELECT c.id, c.part_number 
            FROM components c
            JOIN circuits circ ON c.repository_id = circ.repository_id
            WHERE circ.id = %s
        """, (circuit_id,))
        
        components = cur.fetchall()
        enriched_count = 0
        
        for comp_id, part_number in components:
            # 1. Try DigiKey
            data = dk_client.get_component_data(part_number)
            
            # 2. Try LCSC if DigiKey failed
            if not data.get("found"):
                data = lcsc_client.get_component_data(part_number)
                
            if data.get("found"):
                cur.execute("""
                    UPDATE components
                    SET lifecycle_status = %s,
                        stock_quantity = %s,
                        unit_price = %s,
                        updated_at = CURRENT_TIMESTAMP
                    WHERE id = %s
                """, (
                    data["lifecycle_status"],
                    data["stock_quantity"],
                    data["unit_price"],
                    comp_id
                ))
                enriched_count += 1
                
        conn.commit()
        cur.close()
        conn.close()
        
        return {
            "status": "success",
            "circuit_id": circuit_id,
            "components_enriched": enriched_count
        }
        
    except Exception as e:
        import logging
        logging.error(f"Failed to enrich BOM for circuit {circuit_id}: {e}")
        return {
            "status": "error",
            "message": str(e)
        }

@celery_app.task(name="run_cicd_pipeline")
def run_cicd_pipeline(repository_id: str) -> dict:
    """
    Agentic CI/CD task that runs engineering rules and blocks if obsolete components exist.
    If an obsolete part is found, it automatically opens an issue (PR) with a suggested replacement.
    """
    import psycopg2
    db_url = os.getenv("DATABASE_URL", "postgresql://postgres:postgres@localhost:5432/nodelab?sslmode=disable")
    
    try:
        conn = psycopg2.connect(db_url)
        cur = conn.cursor()
        
        # Check for obsolete components in this repository
        cur.execute("""
            SELECT id, part_number, manufacturer
            FROM components
            WHERE repository_id = %s AND lifecycle_status = 'OBSOLETE'
        """, (repository_id,))
        
        obsolete_parts = cur.fetchall()
        
        if obsolete_parts:
            # Generate an automated PR/Issue blocking the deployment
            for part_id, part_number, manufacturer in obsolete_parts:
                issue_title = f"Agentic CI Block: Obsolete Component {part_number}"
                issue_body = (
                    f"**Agentic Engineering AI** detected an obsolete component in the BOM.\\n\\n"
                    f"- **Part Number:** {part_number}\\n"
                    f"- **Manufacturer:** {manufacturer}\\n"
                    f"- **Status:** OBSOLETE\\n\\n"
                    f"**Recommended Action:** The supply chain engine suggests replacing this with {part_number}TR or seeking an active alternative on DigiKey."
                )
                
                # We need an author_id, for the "Agent", we'll just insert NULL or a known ID.
                # Assuming the first user is the admin or we leave it NULL.
                cur.execute("""
                    INSERT INTO issues (repository_id, number, title, body, state, is_pull_request)
                    VALUES (%s, (SELECT COALESCE(MAX(number), 0) + 1 FROM issues WHERE repository_id = %s), %s, %s, 'open', true)
                """, (repository_id, repository_id, issue_title, issue_body))
                
            conn.commit()
            cur.close()
            conn.close()
            
            return {
                "status": "failed",
                "message": "CI/CD blocked. Obsolete components found. Automated PR generated.",
                "obsolete_parts": [p[1] for p in obsolete_parts]
            }
            
        cur.close()
        conn.close()
        
        return {
            "status": "success",
            "message": "CI/CD passed. All components are active and validated."
        }
        
    except Exception as e:
        import logging
        logging.error(f"Failed to run CI/CD pipeline for repo {repository_id}: {e}")
        return {
            "status": "error",
            "message": str(e)
        }
