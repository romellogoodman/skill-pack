import asyncio
import os

import boto3
from botocore.exceptions import ClientError

from tilecache.storage import TileKey


class S3Backend:
    def __init__(self, bucket: str | None = None) -> None:
        self.bucket = bucket or os.environ["TILECACHE_BUCKET"]
        self._s3 = boto3.client("s3")

    async def get(self, key: TileKey) -> bytes | None:
        def _get() -> bytes | None:
            try:
                obj = self._s3.get_object(Bucket=self.bucket, Key=key.path())
            except ClientError as err:
                if err.response["Error"]["Code"] == "NoSuchKey":
                    return None
                raise
            return obj["Body"].read()

        return await asyncio.to_thread(_get)

    async def put(self, key: TileKey, data: bytes) -> None:
        await asyncio.to_thread(
            self._s3.put_object,
            Bucket=self.bucket,
            Key=key.path(),
            Body=data,
            ContentType="image/png",
        )

    async def delete_layer(self, layer: str) -> int:
        def _delete() -> int:
            removed = 0
            pages = self._s3.get_paginator("list_objects_v2").paginate(
                Bucket=self.bucket, Prefix=f"{layer}/"
            )
            for page in pages:
                keys = [{"Key": o["Key"]} for o in page.get("Contents", [])]
                if keys:
                    self._s3.delete_objects(Bucket=self.bucket, Delete={"Objects": keys})
                    removed += len(keys)
            return removed

        return await asyncio.to_thread(_delete)
