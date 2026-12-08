from collections.abc import Callable, Iterator
from dataclasses import dataclass
from typing import Any

Level = str  # "error" or "warning"


@dataclass(frozen=True)
class Problem:
    code: str
    level: Level
    path: str
    message: str


Check = Callable[[dict[str, Any], str], Iterator[Problem]]

# Filled in by the @rule decorator when geojson_lint.rules is imported.
RULES: dict[str, Check] = {}


def rule(code: str) -> Callable[[Check], Check]:
    """Register a check under a rule code. Codes are public; never reuse one."""

    def register(check: Check) -> Check:
        if code in RULES:
            raise ValueError(f"duplicate rule code {code}")
        RULES[code] = check
        return check

    return register


def walk(node: Any, path: str = "$") -> Iterator[tuple[dict[str, Any], str]]:
    """Yield every GeoJSON object (anything with a `type`) and its JSON path."""
    if isinstance(node, dict):
        if "type" in node:
            yield node, path
        for key in ("features", "geometries"):
            for i, child in enumerate(node.get(key) or []):
                yield from walk(child, f"{path}.{key}[{i}]")
        if isinstance(node.get("geometry"), dict):
            yield from walk(node["geometry"], f"{path}.geometry")


def lint(document: Any) -> list[Problem]:
    from geojson_lint import rules  # noqa: F401  (import registers the rules)

    problems: list[Problem] = []
    for obj, path in walk(document):
        for check in RULES.values():
            problems.extend(check(obj, path))
    return sorted(problems, key=lambda p: (p.path, p.code))
