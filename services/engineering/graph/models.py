from pydantic import BaseModel, Field

class Pin(BaseModel):
    id: str
    name: str
    electrical_type: str | None = None  # e.g. "power_in", "output", "passive"

class Component(BaseModel):
    id: str
    reference: str  # e.g. "R1", "U2"
    value: str | None = None
    footprint: str | None = None
    pins: dict[str, Pin] = Field(default_factory=dict)

class Connection(BaseModel):
    component_id: str
    pin_id: str

class Net(BaseModel):
    id: str
    name: str
    connections: list[Connection] = Field(default_factory=list)

class CircuitGraph(BaseModel):
    """The Canonical Engineering Model for all electronic designs in NEE."""
    components: dict[str, Component] = Field(default_factory=dict)
    nets: dict[str, Net] = Field(default_factory=dict)

    def get_connected_components(self, net_id: str) -> list[Component]:
        if net_id not in self.nets:
            return []
        
        connected = []
        for conn in self.nets[net_id].connections:
            if conn.component_id in self.components:
                connected.append(self.components[conn.component_id])
        return connected
