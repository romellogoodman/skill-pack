from contextlib import asynccontextmanager

from fastapi import FastAPI

from linkshelf.db import init_db
from linkshelf.routes import links


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield


app = FastAPI(title="linkshelf", lifespan=lifespan)
app.include_router(links.router, prefix="/links", tags=["links"])


@app.get("/healthz")
def healthz() -> dict[str, str]:
    return {"status": "ok"}
