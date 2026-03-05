from django.urls import path
from .views import (
    DoctorLoginView, DoctorDashboardView,
    DoctorAppointmentListView, DoctorAppointmentDetailView,
    DoctorProfileView, DoctorChangePasswordView
)

urlpatterns = [
    path('login/', DoctorLoginView.as_view(), name='doctor_login'),
    path('dashboard/', DoctorDashboardView.as_view(), name='doctor_dashboard'),
    path('appointments/', DoctorAppointmentListView.as_view(), name='doctor_appointments'),
    path('appointments/<int:pk>/', DoctorAppointmentDetailView.as_view(), name='doctor_appointment_detail'),
    path('profile/', DoctorProfileView.as_view(), name='doctor_profile'),
    path('change-password/', DoctorChangePasswordView.as_view(), name='doctor_change_password'),
]