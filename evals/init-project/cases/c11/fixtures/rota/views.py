from datetime import date, timedelta

from flask import Blueprint, abort, redirect, render_template, request, url_for

from rota import db
from rota.models import Shift, Staff

bp = Blueprint("rota", __name__)


def week_of(day: date) -> list[date]:
    monday = day - timedelta(days=day.weekday())
    return [monday + timedelta(days=offset) for offset in range(7)]


@bp.get("/")
def this_week():
    days = week_of(date.today())
    shifts = db.session.scalars(
        db.select(Shift).where(Shift.day.between(days[0], days[-1])).order_by(Shift.day)
    ).all()
    return render_template("week.html", days=days, shifts=shifts)


@bp.post("/shifts")
def assign():
    staff = db.session.get(Staff, request.form.get("staff_id", type=int))
    if staff is None:
        abort(404)
    shift = Shift(
        staff=staff,
        day=date.fromisoformat(request.form["day"]),
        slot=request.form["slot"],
    )
    db.session.add(shift)
    db.session.commit()
    return redirect(url_for("rota.this_week"))
