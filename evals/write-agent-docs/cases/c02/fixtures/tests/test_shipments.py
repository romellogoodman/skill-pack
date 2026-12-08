from datetime import UTC, datetime

import pytest

from app.carriers.base import CarrierStatus


def test_rejects_unnormalised_status():
    with pytest.raises(ValueError):
        CarrierStatus("lost_in_space", "X", datetime.now(UTC))


def test_accepts_normalised_status():
    assert CarrierStatus("delivered", "D", datetime.now(UTC)).status == "delivered"
