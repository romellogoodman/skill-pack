from datetime import date

from sqlalchemy.orm import Mapped, mapped_column, relationship

from rota import db


class Staff(db.Model):
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(unique=True)
    role: Mapped[str]  # "vet", "nurse" or "reception"
    shifts: Mapped[list["Shift"]] = relationship(back_populates="staff")


class Shift(db.Model):
    __table_args__ = (db.UniqueConstraint("staff_id", "day", name="one_shift_per_day"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    staff_id: Mapped[int] = mapped_column(db.ForeignKey("staff.id"))
    day: Mapped[date]
    slot: Mapped[str]  # "early", "late" or "on-call"
    staff: Mapped[Staff] = relationship(back_populates="shifts")
