import httpx
import respx

from tilecache.storage import TileKey
from tilecache.upstream import UpstreamClient


@respx.mock
async def test_fetch_uses_layer_url(streets_tile):
    route = respx.get("https://tiles.example-maps.com/streets/12/2046/1361.png").mock(
        return_value=httpx.Response(200, content=streets_tile)
    )
    data = await UpstreamClient().fetch(TileKey("streets", 12, 2046, 1361))
    assert route.called
    assert data == streets_tile
