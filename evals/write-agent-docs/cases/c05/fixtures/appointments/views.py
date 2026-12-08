from datetime import date

from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from django.views.decorators.http import require_POST

from appointments.models import Appointment


def day_view(request, clinic_id: int, day: str):
    target = date.fromisoformat(day)
    rows = Appointment.objects.filter(clinic_id=clinic_id, starts_at__date=target).order_by(
        "starts_at"
    )
    return JsonResponse(
        {"appointments": [{"id": a.id, "starts_at": a.starts_at.isoformat(), "status": a.status} for a in rows]}
    )


@require_POST
def cancel(request, pk: int):
    appointment = get_object_or_404(Appointment, pk=pk)
    appointment.status = Appointment.Status.CANCELLED
    appointment.save(update_fields=["status"])
    return JsonResponse({"id": appointment.id, "status": appointment.status})
