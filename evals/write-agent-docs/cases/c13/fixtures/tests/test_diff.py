from pathlib import Path

from csvdelta.diff import diff_rows
from csvdelta.read import read_keyed

DATA = Path(__file__).parent / "data"


def test_added_removed_changed() -> None:
    before = read_keyed(str(DATA / "old.csv"), ("id",))
    after = read_keyed(str(DATA / "new.csv"), ("id",))
    delta = diff_rows(before, after)
    assert [r["id"] for r in delta.added] == ["3"]
    assert [r["id"] for r in delta.removed] == ["2"]
    assert [b["qty"] for _, b in delta.changed] == ["4"]
