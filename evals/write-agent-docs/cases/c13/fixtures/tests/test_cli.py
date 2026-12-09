from pathlib import Path

from click.testing import CliRunner

from csvdelta.cli import main

DATA = Path(__file__).parent / "data"


def test_exit_code_is_1_when_files_differ() -> None:
    result = CliRunner().invoke(main, [str(DATA / "old.csv"), str(DATA / "new.csv"), "--key", "id"])
    assert result.exit_code == 1


def test_exit_code_is_2_on_missing_key_column() -> None:
    result = CliRunner().invoke(main, [str(DATA / "old.csv"), str(DATA / "new.csv"), "--key", "sku"])
    assert result.exit_code == 2
