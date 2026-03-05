from django.urls import path
from .views import (
    PatientRegistrationView, PatientLoginView,
    DoctorListView, DoctorDetailView, DoctorAvailabilityView,
    AppointmentCreateView, AppointmentListView, AppointmentCancelView,
    PatientProfileView, ChangePasswordView
)

urlpatterns = [
    # Auth
    path('register/', PatientRegistrationView.as_view(), name='patient_register'),
    path('login/', PatientLoginView.as_view(), name='patient_login'),

    # Doctors
    path('doctors/', DoctorListView.as_view(), name='doctor_list'),
    path('doctors/<int:pk>/', DoctorDetailView.as_view(), name='doctor_detail'),
    path('doctors/<int:doctor_id>/availability/', DoctorAvailabilityView.as_view(), name='doctor_availability'),

    # Appointments
    path('appointments/', AppointmentCreateView.as_view(), name='book_appointment'),
    path('appointments/list/', AppointmentListView.as_view(), name='appointment_list'),
    path('appointments/<int:pk>/cancel/', AppointmentCancelView.as_view(), name='cancel_appointment'),

    # Profile
    path('profile/', PatientProfileView.as_view(), name='patient_profile'),
    path('change-password/', ChangePasswordView.as_view(), name='change_password'),
]