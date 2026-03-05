from django.shortcuts import render

# Create your views here.
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from appointments.models import Doctor, Patient, Appointment
from .serializers import (
    PatientRegistrationSerializer, PatientLoginSerializer,
    DoctorListSerializer, DoctorDetailSerializer,
    AppointmentBookingSerializer, AppointmentListSerializer,
    PatientProfileSerializer, ChangePasswordSerializer
)
from datetime import datetime, timedelta, date, time

# Helper function to generate token for user
def get_tokens_for_user(user):
    refresh = RefreshToken.for_user(user)
    return {
        'refresh': str(refresh),
        'access': str(refresh.access_token),
    }

# Register
class PatientRegistrationView(generics.CreateAPIView):
    serializer_class = PatientRegistrationSerializer
    permission_classes = [permissions.AllowAny]

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            tokens = get_tokens_for_user(user)
            return Response({
                'message': 'Patient registered successfully',
                **tokens
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

# Login
class PatientLoginView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = PatientLoginSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.validated_data
            tokens = get_tokens_for_user(user)
            return Response({
                'message': 'Login successful',
                **tokens
            })
        return Response(serializer.errors, status=status.HTTP_401_UNAUTHORIZED)

# List all doctors (public but authenticated)
class DoctorListView(generics.ListAPIView):
    queryset = Doctor.objects.all()
    serializer_class = DoctorListSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # Optional filtering by specialization
        specialization = self.request.query_params.get('specialization')
        if specialization:
            return Doctor.objects.filter(specialization__icontains=specialization)
        return Doctor.objects.all()

# Single doctor detail
class DoctorDetailView(generics.RetrieveAPIView):
    queryset = Doctor.objects.all()
    serializer_class = DoctorDetailSerializer
    permission_classes = [permissions.IsAuthenticated]

# Check doctor availability for a given date
class DoctorAvailabilityView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, doctor_id):
        try:
            doctor = Doctor.objects.get(id=doctor_id)
        except Doctor.DoesNotExist:
            return Response({'error': 'Doctor not found'}, status=status.HTTP_404_NOT_FOUND)

        date_str = request.query_params.get('date')
        if not date_str:
            return Response({'error': 'Date parameter required (YYYY-MM-DD)'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            appointment_date = datetime.strptime(date_str, '%Y-%m-%d').date()
        except ValueError:
            return Response({'error': 'Invalid date format'}, status=status.HTTP_400_BAD_REQUEST)

        # Check if doctor works on this day
        day_of_week = appointment_date.strftime('%a')  # Mon, Tue, etc.
        # Note: field name in model is 'available_days' (typo corrected).
        available_days_list = doctor.available_days.split(',') if doctor.available_days else []
        if day_of_week not in available_days_list:
            return Response({
                'date': date_str,
                'available_slots': [],
                'message': f'Doctor not available on {day_of_week}'
            })

        # Doctor's timing
        start_time = doctor.start_time
        end_time = doctor.end_time
        slot_duration = timedelta(minutes=doctor.slot_duration)

        # Generate all slots
        slots = []
        current_time = datetime.combine(appointment_date, start_time)
        end_datetime = datetime.combine(appointment_date, end_time)

        while current_time + slot_duration <= end_datetime:
            slot_end = current_time + slot_duration
            slots.append({
                'start': current_time.time().strftime('%H:%M'),
                'end': slot_end.time().strftime('%H:%M')
            })
            current_time += slot_duration

        # Remove lunch break if enabled
        if doctor.has_lunch_break and doctor.lunch_start and doctor.lunch_end:
            lunch_start_dt = datetime.combine(appointment_date, doctor.lunch_start)
            lunch_end_dt = datetime.combine(appointment_date, doctor.lunch_end)
            slots = [
                slot for slot in slots
                if not (lunch_start_dt.time() <= datetime.strptime(slot['start'], '%H:%M').time() < lunch_end_dt.time())
            ]

        # Get booked appointments
        booked = Appointment.objects.filter(
            doctor=doctor,
            appointment_date=appointment_date,
            status__in=['Pending', 'Approved']
        ).values_list('appointment_time', flat=True)

        booked_times = [t.strftime('%H:%M') for t in booked]

        # Filter available slots
        available_slots = [
            slot for slot in slots
            if slot['start'] not in booked_times
        ]

        return Response({
            'date': date_str,
            'day': day_of_week,
            'doctor_availability': {
                'available_days': available_days_list,
                'start_time': doctor.start_time.strftime('%H:%M'),
                'end_time': doctor.end_time.strftime('%H:%M'),
                'slot_duration': doctor.slot_duration,
                'has_lunch_break': doctor.has_lunch_break,
                'lunch_break': f"{doctor.lunch_start.strftime('%H:%M')} - {doctor.lunch_end.strftime('%H:%M')}" if doctor.has_lunch_break else None
            },
            'available_slots': available_slots
        })

# Book appointment
class AppointmentCreateView(generics.CreateAPIView):
    serializer_class = AppointmentBookingSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        # Get patient associated with logged in user
        patient = Patient.objects.get(user=self.request.user)
        serializer.save(patient=patient, status='Pending')

# List patient's own appointments
class AppointmentListView(generics.ListAPIView):
    serializer_class = AppointmentListSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        patient = Patient.objects.get(user=self.request.user)
        return Appointment.objects.filter(patient=patient).order_by('-appointment_date', '-appointment_time')

# Cancel appointment
class AppointmentCancelView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, pk):
        try:
            appointment = Appointment.objects.get(pk=pk, patient__user=request.user)
        except Appointment.DoesNotExist:
            return Response({'error': 'Appointment not found'}, status=status.HTTP_404_NOT_FOUND)

        # Only allow cancellation if status is Pending or Approved and date is in future
        if appointment.status in ['Pending', 'Approved'] and appointment.appointment_date >= date.today():
            appointment.status = 'Cancelled'
            appointment.save()
            return Response({'message': 'Appointment cancelled successfully'})
        else:
            return Response({'error': 'Cannot cancel this appointment'}, status=status.HTTP_400_BAD_REQUEST)

# Patient profile
class PatientProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = PatientProfileSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return Patient.objects.get(user=self.request.user)

# Change password
class ChangePasswordView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        serializer = ChangePasswordSerializer(data=request.data, context={'request': request})
        if serializer.is_valid():
            serializer.save()
            return Response({'message': 'Password changed successfully'})
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)