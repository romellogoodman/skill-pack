import argparse
import json
import sys
from pathlib import Path

from geojson_lint.engine import lint
from geojson_lint.report import to_json, to_text


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="geojson-lint")
    parser.add_argument("files", nargs="+", type=Path)
    parser.add_argument("--format", choices=["text", "json"], default="text")
    args = parser.parse_args(argv)

    failed = False
    for path in args.files:
        try:
            document = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as err:
            print(f"{path}: cannot read: {err}", file=sys.stderr)
            failed = True
            continue
        problems = lint(document)
        print(to_json(path, problems) if args.format == "json" else to_text(path, problems))
        failed = failed or any(p.level == "error" for p in problems)
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
