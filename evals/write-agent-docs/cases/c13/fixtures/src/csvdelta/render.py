import json

from .diff import Delta


def render_text(delta: Delta) -> str:
    lines = [f"+ {r}" for r in delta.added]
    lines += [f"- {r}" for r in delta.removed]
    lines += [f"~ {a} -> {b}" for a, b in delta.changed]
    return "\n".join(lines) or "no differences"


def render_json(delta: Delta) -> str:
    return json.dumps(
        {"added": delta.added, "removed": delta.removed, "changed": [list(p) for p in delta.changed]},
        indent=2,
    )
