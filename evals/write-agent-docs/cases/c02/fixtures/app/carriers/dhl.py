from datetime import UTC, datetime

import httpx

from app.carriers.base import Carrier, CarrierStatus

_CODES = {
    "pre-transit": "label_created",
    "transit": "in_transit",
    "delivered": "delivered",
    "failure": "exception",
}


class DhlCarrier(Carrier):
    name = "dhl"

    async def fetch_status(self, tracking_number: str) -> CarrierStatus:
        async with httpx.AsyncClient(base_url="https://api-eu.dhl.com") as client:
            res = await client.get("/track/shipments", params={"trackingNumber": tracking_number})
            res.raise_for_status()
        code = res.json()["shipments"][0]["status"]["statusCode"]
        return CarrierStatus(_CODES.get(code, "exception"), code, datetime.now(UTC))
