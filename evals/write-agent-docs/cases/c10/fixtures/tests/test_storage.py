from tilecache.storage import TileKey
from tilecache.storage.disk import DiskBackend

KEY = TileKey("streets", 12, 2046, 1361)


async def test_disk_round_trip(tmp_path, streets_tile):
    backend = DiskBackend(str(tmp_path))
    assert await backend.get(KEY) is None
    await backend.put(KEY, streets_tile)
    assert await backend.get(KEY) == streets_tile


async def test_delete_layer_counts_tiles(tmp_path, streets_tile):
    backend = DiskBackend(str(tmp_path))
    await backend.put(KEY, streets_tile)
    assert await backend.delete_layer("streets") == 1
    assert await backend.get(KEY) is None
