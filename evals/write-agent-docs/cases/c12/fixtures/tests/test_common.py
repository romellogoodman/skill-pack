from datetime import date, datetime
from decimal import Decimal

from common import day_bounds, format_cell, write_csv


def test_day_bounds_is_half_open():
    start, end = day_bounds(date(2026, 3, 1))
    assert start == datetime(2026, 3, 1)
    assert end == datetime(2026, 3, 2)


def test_format_cell():
    assert format_cell(None) == ""
    assert format_cell(True) == "true"
    assert format_cell(Decimal("12.5")) == "12.50"
    assert format_cell(datetime(2026, 3, 1, 2, 15)) == "2026-03-01T02:15:00Z"


def test_write_csv_counts_rows(tmp_path):
    out = tmp_path / "x.csv"
    assert write_csv(out, ["a", "b"], [(1, None), (2, False)]) == 2
    assert out.read_text().splitlines() == ["a,b", "1,", "2,false"]
