"""Upload a file to S3: upload.py <local path> s3://bucket/key"""
import sys
from urllib.parse import urlparse

import boto3


def main() -> None:
    local, target = sys.argv[1], urlparse(sys.argv[2])
    boto3.client("s3").upload_file(local, target.netloc, target.path.lstrip("/"))
    print(f"uploaded {local} -> {sys.argv[2]}")


if __name__ == "__main__":
    main()
