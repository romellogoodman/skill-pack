import argparse

import uvicorn

from tilecache.server import build_app


def main() -> None:
    parser = argparse.ArgumentParser(prog="tilecache")
    sub = parser.add_subparsers(dest="command", required=True)
    serve = sub.add_parser("serve", help="run the proxy")
    serve.add_argument("--port", type=int, default=8080)
    serve.add_argument("--storage", choices=["disk", "s3"], default="disk")
    args = parser.parse_args()

    if args.command == "serve":
        uvicorn.run(build_app(storage=args.storage), host="0.0.0.0", port=args.port)
