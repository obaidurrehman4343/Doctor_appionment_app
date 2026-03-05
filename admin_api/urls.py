from django.urls import path
from .views import AdminRegistrationView, AdminLoginView, AdminDashboardView, DoctorListCreateView, DoctorRetrieveUpdateDestroyView

urlpatterns = [
    path('register/', AdminRegistrationView.as_view(), name='admin_register'),
    path('login/', AdminLoginView.as_view(), name='admin_login'),
    path('dashboard/', AdminDashboardView.as_view(), name='admin_dashboard'),
    path('doctors/', DoctorListCreateView.as_view(), name='doctor_list_create'),
    path('doctors/<int:pk>/', DoctorRetrieveUpdateDestroyView.as_view(), name='doctor_detail'),
]