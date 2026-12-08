from datetime import UTC, datetime

import httpx

from app.carriers.base import Carrier, CarrierStatus

_CODES = {"M": "label_created", "I": "in_transit", "O": "out_for_delivery", "D": "delivered"}


class UpsCarrier(Carrier):
    name = "ups"

    async def fetch_status(self, tracking_number: str) -> CarrierStatus:
        async with httpx.AsyncClient(base_url="https://onlinetools.ups.com") as client:
            res = await client.get(f"/api/track/v1/details/{tracking_number}")
            res.raise_for_status()
        code = res.json()["trackResponse"]["shipment"][0]["package"][0]["currentStatus"]["type"]
        return CarrierStatus(_CODES.get(code, "exception"), code, datetime.now(UTC))
