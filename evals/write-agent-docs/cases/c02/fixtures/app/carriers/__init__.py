from app.carriers.base import Carrier
from app.carriers.dhl import DhlCarrier
from app.carriers.ups import UpsCarrier

REGISTRY: dict[str, type[Carrier]] = {
    "ups": UpsCarrier,
    "dhl": DhlCarrier,
}


def get_carrier(name: str) -> Carrier:
    return REGISTRY[name]()
