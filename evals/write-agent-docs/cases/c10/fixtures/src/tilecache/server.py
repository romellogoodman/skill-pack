from starlette.applications import Starlette
from starlette.requests import Request
from starlette.responses import Response
from starlette.routing import Route

from tilecache.storage import TileKey, make_backend
from tilecache.upstream import UpstreamClient


def build_app(storage: str = "disk", upstream: UpstreamClient | None = None) -> Starlette:
    backend = make_backend(storage)
    client = upstream or UpstreamClient()

    async def tile(request: Request) -> Response:
        params = request.path_params
        key = TileKey(params["layer"], params["z"], params["x"], params["y"])
        cached = await backend.get(key)
        if cached is not None:
            return Response(cached, media_type="image/png", headers={"x-tilecache": "hit"})
        data = await client.fetch(key)
        await backend.put(key, data)
        return Response(data, media_type="image/png", headers={"x-tilecache": "miss"})

    return Starlette(routes=[Route("/{layer}/{z:int}/{x:int}/{y:int}.png", tile)])
