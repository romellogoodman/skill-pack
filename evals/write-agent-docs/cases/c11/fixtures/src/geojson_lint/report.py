import json
from pathlib import Path

from geojson_lint.engine import Problem


def to_text(path: Path, problems: list[Problem]) -> str:
    if not problems:
        return f"{path}: ok"
    return "\n".join(f"{path}: {p.code} {p.path}: {p.message}" for p in problems)


def to_json(path: Path, problems: list[Problem]) -> str:
    return json.dumps(
        {
            "file": str(path),
            "problems": [
                {"code": p.code, "level": p.level, "path": p.path, "message": p.message}
                for p in problems
            ],
        }
    )
