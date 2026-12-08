from django.urls import path

from appointments import views

urlpatterns = [
    path("clinics/<int:clinic_id>/day/<str:day>/", views.day_view, name="day-view"),
    path("appointments/<int:pk>/cancel/", views.cancel, name="cancel"),
]
