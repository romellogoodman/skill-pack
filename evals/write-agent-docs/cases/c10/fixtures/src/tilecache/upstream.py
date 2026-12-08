import asyncio
import os

import httpx

from tilecache.storage import TileKey

UPSTREAMS = {
    "streets": "https://tiles.example-maps.com/streets/{z}/{x}/{y}.png",
    "terrain": "https://tiles.example-maps.com/terrain/{z}/{x}/{y}.png",
}


class UpstreamClient:
    """Fetches a tile from the provider, at most `max_concurrent` at a time."""

    def __init__(self, max_concurrent: int = 4) -> None:
        self._gate = asyncio.Semaphore(max_concurrent)
        self._client = httpx.AsyncClient(
            headers={"x-api-key": os.environ.get("TILE_API_KEY", "")}, timeout=10
        )

    async def fetch(self, key: TileKey) -> bytes:
        url = UPSTREAMS[key.layer].format(z=key.z, x=key.x, y=key.y)
        async with self._gate:
            response = await self._client.get(url)
        response.raise_for_status()
        return response.content
