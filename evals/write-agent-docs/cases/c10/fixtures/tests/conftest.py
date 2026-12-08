from pathlib import Path

import pytest

FIXTURES = Path(__file__).parent / "fixtures"


@pytest.fixture
def streets_tile() -> bytes:
    """A recorded upstream response. Tests must never call the real provider."""
    return (FIXTURES / "streets_12_2046_1361.png").read_bytes()
