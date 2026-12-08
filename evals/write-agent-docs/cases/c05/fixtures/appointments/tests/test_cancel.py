from datetime import UTC, datetime

import pytest

from appointments.models import Appointment, Clinic


@pytest.mark.django_db
def test_cancel_marks_appointment_cancelled(client):
    clinic = Clinic.objects.create(name="Leeds North")
    appt = Appointment.objects.create(
        clinic=clinic, patient_ref="P-1001", starts_at=datetime(2026, 6, 1, 9, 0, tzinfo=UTC)
    )
    response = client.post(f"/appointments/{appt.pk}/cancel/")
    assert response.status_code == 200
    appt.refresh_from_db()
    assert appt.status == "cancelled"
