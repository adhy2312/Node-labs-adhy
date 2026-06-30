from typing import Protocol, Any
from pydantic import BaseModel
from services.engineering.graph.models import CircuitGraph

class RuleResult(BaseModel):
    rule_name: str
    passed: bool
    severity: str  # "info", "warning", "error"
    message: str
    affected_components: list[str] = []
    affected_nets: list[str] = []

class Rule(Protocol):
    name: str
    description: str

    def evaluate(self, graph: CircuitGraph) -> list[RuleResult]:
        ...

class FloatingPinValidator:
    """Checks for pins that are not connected to any net."""
    
    name = "Floating Pin Check"
    description = "Validates that all component pins are connected to at least one net."

    def evaluate(self, graph: CircuitGraph) -> list[RuleResult]:
        results = []
        
        # Build a set of all (component_id, pin_id) that are connected
        connected_pins = set()
        for net in graph.nets.values():
            for conn in net.connections:
                connected_pins.add((conn.component_id, conn.pin_id))

        # Check all pins on all components
        for comp in graph.components.values():
            for pin_id, pin in comp.pins.items():
                if (comp.id, pin_id) not in connected_pins:
                    results.append(RuleResult(
                        rule_name=self.name,
                        passed=False,
                        severity="warning",
                        message=f"Pin {pin.name} on component {comp.reference} is floating.",
                        affected_components=[comp.id]
                    ))
                    
        if not results:
            results.append(RuleResult(
                rule_name=self.name,
                passed=True,
                severity="info",
                message="No floating pins detected."
            ))
            
        return results

class ResistorValueValidator:
    """Checks if resistors have values assigned."""
    
    name = "Resistor Value Check"
    description = "Validates that all resistors have a value."

    def evaluate(self, graph: CircuitGraph) -> list[RuleResult]:
        results = []
        for comp in graph.components.values():
            if comp.reference.startswith("R"):
                if not comp.value or comp.value.strip() == "":
                    results.append(RuleResult(
                        rule_name=self.name,
                        passed=False,
                        severity="error",
                        message=f"Resistor {comp.reference} has no value assigned.",
                        affected_components=[comp.id]
                    ))
                    
        if not results:
            results.append(RuleResult(
                rule_name=self.name,
                passed=True,
                severity="info",
                message="All resistors have valid values."
            ))
            
        return results
