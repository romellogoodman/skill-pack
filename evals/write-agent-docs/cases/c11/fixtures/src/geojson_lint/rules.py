from collections.abc import Iterator
from typing import Any

from geojson_lint.engine import Problem, rule

KNOWN_TYPES = {
    "Point", "MultiPoint", "LineString", "MultiLineString", "Polygon",
    "MultiPolygon", "GeometryCollection", "Feature", "FeatureCollection",
}


def _positions(coords: Any) -> Iterator[list[float]]:
    if isinstance(coords, list) and coords and isinstance(coords[0], (int, float)):
        yield coords
    elif isinstance(coords, list):
        for child in coords:
            yield from _positions(child)


def _rings(obj: dict[str, Any]) -> Iterator[tuple[int, list[list[float]]]]:
    """Yield (index within its polygon, ring). Index 0 is the exterior ring."""
    if obj.get("type") == "Polygon":
        yield from enumerate(obj.get("coordinates") or [])
    elif obj.get("type") == "MultiPolygon":
        for polygon in obj.get("coordinates") or []:
            yield from enumerate(polygon)


@rule("GJ001")
def known_type(obj: dict[str, Any], path: str) -> Iterator[Problem]:
    if obj["type"] not in KNOWN_TYPES:
        yield Problem("GJ001", "error", path, f"unknown type {obj['type']!r}")


@rule("GJ002")
def position_in_range(obj: dict[str, Any], path: str) -> Iterator[Problem]:
    for position in _positions(obj.get("coordinates")):
        lon, lat = position[0], position[1]
        if not (-180 <= lon <= 180 and -90 <= lat <= 90):
            yield Problem(
                "GJ002", "error", path,
                f"position {position} is out of range (is it lat/lon instead of lon/lat?)",
            )
            return


@rule("GJ003")
def ring_closed(obj: dict[str, Any], path: str) -> Iterator[Problem]:
    for _, ring in _rings(obj):
        if len(ring) < 4:
            yield Problem("GJ003", "error", path, "ring has fewer than 4 positions")
        elif ring[0] != ring[-1]:
            yield Problem("GJ003", "error", path, "ring is not closed")


@rule("GJ004")
def exterior_ring_ccw(obj: dict[str, Any], path: str) -> Iterator[Problem]:
    for index, ring in _rings(obj):
        if index != 0 or len(ring) < 4 or ring[0] != ring[-1]:
            continue  # GJ003 already reports rings that are not valid
        # Shoelace formula: positive area means counter-clockwise.
        area = sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(ring, ring[1:], strict=False))
        if area < 0:
            yield Problem("GJ004", "warning", path, "exterior ring is clockwise")
