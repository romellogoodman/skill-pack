from abc import ABC, abstractmethod
from dataclasses import dataclass
from datetime import datetime

# The only statuses the rest of the system understands.
NORMALISED = {"label_created", "in_transit", "out_for_delivery", "delivered", "exception"}


@dataclass(frozen=True)
class CarrierStatus:
    status: str
    raw_code: str
    observed_at: datetime

    def __post_init__(self) -> None:
        if self.status not in NORMALISED:
            raise ValueError(f"not a normalised status: {self.status}")


class Carrier(ABC):
    name: str

    @abstractmethod
    async def fetch_status(self, tracking_number: str) -> CarrierStatus:
        """Ask the carrier for the latest status and map it onto NORMALISED."""
