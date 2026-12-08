from fastapi import FastAPI

from app.routes import shipments

app = FastAPI(title="parcel-tracker")
app.include_router(shipments.router, prefix="/shipments", tags=["shipments"])


@app.get("/healthz")
async def healthz() -> dict[str, str]:
    return {"status": "ok"}
