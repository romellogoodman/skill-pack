from dataclasses import dataclass
from typing import Protocol


@dataclass(frozen=True)
class TileKey:
    layer: str
    z: int
    x: int
    y: int

    def path(self) -> str:
        return f"{self.layer}/{self.z}/{self.x}/{self.y}.png"


class StorageBackend(Protocol):
    async def get(self, key: TileKey) -> bytes | None: ...

    async def put(self, key: TileKey, data: bytes) -> None: ...

    async def delete_layer(self, layer: str) -> int:
        """Remove every tile of a layer; returns how many were removed."""
        ...


def make_backend(name: str) -> StorageBackend:
    if name == "disk":
        from tilecache.storage.disk import DiskBackend

        return DiskBackend()
    if name == "s3":
        from tilecache.storage.s3 import S3Backend

        return S3Backend()
    raise ValueError(f"unknown storage backend: {name}")
