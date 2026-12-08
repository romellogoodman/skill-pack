from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.carriers import get_carrier
from app.db import get_session
from app.models import Shipment

router = APIRouter()


@router.get("/{tracking_number}")
async def get_shipment(tracking_number: str, session: AsyncSession = Depends(get_session)):
    shipment = await session.scalar(
        select(Shipment).where(Shipment.tracking_number == tracking_number)
    )
    if shipment is None:
        raise HTTPException(status_code=404, detail="unknown tracking number")
    return {"tracking_number": shipment.tracking_number, "status": shipment.status}


@router.post("/{tracking_number}/refresh")
async def refresh_shipment(tracking_number: str, session: AsyncSession = Depends(get_session)):
    shipment = await session.scalar(
        select(Shipment).where(Shipment.tracking_number == tracking_number)
    )
    if shipment is None:
        raise HTTPException(status_code=404, detail="unknown tracking number")
    carrier = get_carrier(shipment.carrier)
    result = await carrier.fetch_status(tracking_number)
    shipment.status = result.status
    await session.commit()
    return {"tracking_number": tracking_number, "status": shipment.status}
