from django.shortcuts import render

# Create your views here.
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from datetime import datetime, timedelta, date, time
from rest_framework_simplejwt.tokens import RefreshToken
from appointments.models import Doctor, Appointment
from .serializers import (
    DoctorLoginSerializer, DoctorAppointmentSerializer,
    AppointmentStatusUpdateSerializer, DoctorProfileSerializer,
    DoctorChangePasswordSerializer
)

# ---------- Helper: get tokens ----------
def get_tokens_for_user(user):
    refresh = RefreshToken.for_user(user)
    return {
        'refresh': str(refresh),
        'access': str(refresh.access_token),
    }

# ---------- Custom Permission ----------
class IsDoctor(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == 'doctor'

# ---------- Login ----------
class DoctorLoginView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = DoctorLoginSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.validated_data
            tokens = get_tokens_for_user(user)
            return Response({
                'message': 'Login successful',
                **tokens
            })
        return Response(serializer.errors, status=status.HTTP_401_UNAUTHORIZED)

# ---------- Dashboard (simple stats) ----------
class DoctorDashboardView(APIView):
    permission_classes = [IsDoctor]

    def get(self, request):
        doctor = request.user.doctor_profile
        today_appointments = Appointment.objects.filter(
            doctor=doctor,
            appointment_date=date.today()
        ).count()
        pending_appointments = Appointment.objects.filter(
            doctor=doctor,
            status='Pending'
        ).count()
        total_appointments = Appointment.objects.filter(doctor=doctor).count()
        return Response({
            'today_appointments': today_appointments,
            'pending_appointments': pending_appointments,
            'total_appointments': total_appointments,
            'doctor_name': doctor.name
        })

# ---------- List all appointments of the logged-in doctor ----------
class DoctorAppointmentListView(generics.ListAPIView):
    serializer_class = DoctorAppointmentSerializer
    permission_classes = [IsDoctor]

    def get_queryset(self):
        doctor = self.request.user.doctor_profile
        # Optional filtering by date via query params
        queryset = Appointment.objects.filter(doctor=doctor).order_by('-appointment_date', '-appointment_time')
        date_param = self.request.query_params.get('date')
        if date_param:
            queryset = queryset.filter(appointment_date=date_param)
        return queryset

# ---------- Retrieve / Update a single appointment ----------
class DoctorAppointmentDetailView(generics.RetrieveUpdateAPIView):
    permission_classes = [IsDoctor]
    queryset = Appointment.objects.all()
    serializer_class = DoctorAppointmentSerializer  # for GET

    def get_serializer_class(self):
        if self.request.method in ['PUT', 'PATCH']:
            return AppointmentStatusUpdateSerializer
        return DoctorAppointmentSerializer

    def get_queryset(self):
        # ensure doctor can only access their own appointments
        doctor = self.request.user.doctor_profile
        return Appointment.objects.filter(doctor=doctor)

# ---------- Doctor Profile ----------
class DoctorProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = DoctorProfileSerializer
    permission_classes = [IsDoctor]

    def get_object(self):
        return self.request.user.doctor_profile

# ---------- Change Password ----------
class DoctorChangePasswordView(APIView):
    permission_classes = [IsDoctor]

    def post(self, request):
        serializer = DoctorChangePasswordSerializer(data=request.data, context={'request': request})
        if serializer.is_valid():
            serializer.save()
            return Response({'message': 'Password changed successfully'})
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)