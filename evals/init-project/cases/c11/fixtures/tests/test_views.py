from datetime import date

from rota import db
from rota.models import Staff
from rota.views import week_of


def test_week_starts_on_monday():
    days = week_of(date(2026, 12, 9))  # a Wednesday
    assert days[0] == date(2026, 12, 7)
    assert len(days) == 7


def test_assigning_a_shift_redirects_to_the_week(app, client):
    staff = Staff(name="Priya", role="vet")
    db.session.add(staff)
    db.session.commit()

    res = client.post("/shifts", data={"staff_id": staff.id, "day": "2026-12-09", "slot": "early"})
    assert res.status_code == 302


def test_assigning_to_unknown_staff_is_404(client):
    res = client.post("/shifts", data={"staff_id": 999, "day": "2026-12-09", "slot": "early"})
    assert res.status_code == 404
