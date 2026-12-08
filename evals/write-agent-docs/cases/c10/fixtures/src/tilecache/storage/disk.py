import os
import shutil
from pathlib import Path

from tilecache.storage import TileKey


class DiskBackend:
    def __init__(self, root: str | None = None) -> None:
        self.root = Path(root or os.environ.get("TILECACHE_DIR", "/var/cache/tilecache"))

    async def get(self, key: TileKey) -> bytes | None:
        path = self.root / key.path()
        return path.read_bytes() if path.exists() else None

    async def put(self, key: TileKey, data: bytes) -> None:
        path = self.root / key.path()
        path.parent.mkdir(parents=True, exist_ok=True)
        tmp = path.with_suffix(".tmp")
        tmp.write_bytes(data)
        tmp.replace(path)

    async def delete_layer(self, layer: str) -> int:
        target = self.root / layer
        if not target.exists():
            return 0
        count = sum(1 for _ in target.rglob("*.png"))
        shutil.rmtree(target)
        return count
