import json
from pathlib import Path

from geojson_lint import lint

DATA = Path(__file__).parent / "data"


def codes(document) -> list[str]:
    return [p.code for p in lint(document)]


def test_unclosed_ring_fixture():
    document = json.loads((DATA / "unclosed_ring.geojson").read_text())
    problems = lint(document)
    assert [(p.code, p.path) for p in problems] == [("GJ003", "$.features[0].geometry")]


def test_swapped_lat_lon_is_out_of_range():
    assert codes({"type": "Point", "coordinates": [53.8, -101.55]}) == ["GJ002"]


def test_clockwise_exterior_ring_is_a_warning():
    ring = [[0, 0], [0, 1], [1, 1], [1, 0], [0, 0]]
    problems = lint({"type": "Polygon", "coordinates": [ring]})
    assert [(p.code, p.level) for p in problems] == [("GJ004", "warning")]


def test_unknown_type():
    assert codes({"type": "Circle", "coordinates": [0, 0]}) == ["GJ001"]
