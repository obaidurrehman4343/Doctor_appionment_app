from rest_framework import serializers
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from appointments.models import User, Doctor, Appointment,Patient

# ---------- Login ----------
class DoctorLoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField(write_only=True)

    def validate(self, data):
        username = data.get('username')
        password = data.get('password')
        user = authenticate(username=username, password=password)
        if user and user.is_active and user.role == 'doctor':
            return user
        raise serializers.ValidationError("Invalid credentials or not a doctor")

# ---------- Appointment List / Detail ----------
class PatientBasicSerializer(serializers.ModelSerializer):
    class Meta:
        model = Patient  # you need to import Patient
        fields = ['id', 'name', 'phone']

class DoctorAppointmentSerializer(serializers.ModelSerializer):
    patient = PatientBasicSerializer(read_only=True)
    doctor_name = serializers.CharField(source='doctor.name', read_only=True)

    class Meta:
        model = Appointment
        fields = [
            'id', 'patient', 'doctor_name', 'appointment_date',
            'appointment_time', 'status', 'reason', 'ctime'
        ]

# For updating appointment status (doctor can change status)
class AppointmentStatusUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Appointment
        fields = ['status']
        # optionally restrict which statuses are allowed
        extra_kwargs = {'status': {'required': True}}

    def validate_status(self, value):
        allowed = ['Approved', 'Completed', 'Cancelled']  # doctor can't set to 'Pending'?
        if value not in allowed:
            raise serializers.ValidationError(f"Status must be one of {allowed}")
        return value

# ---------- Doctor Profile ----------
class DoctorProfileSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    email = serializers.EmailField(source='user.email', read_only=True)

    class Meta:
        model = Doctor
        fields = [
            'id', 'name', 'specialization', 'experience', 'fee',
            'available_days', 'start_time', 'end_time', 'slot_duration',
            'has_lunch_break', 'lunch_start', 'lunch_end', 'profile_image',
            'username', 'email'
        ]
        read_only_fields = ['id', 'username', 'email']  # doctor can't change these

# ---------- Change Password ----------
class DoctorChangePasswordSerializer(serializers.Serializer):
    old_password = serializers.CharField(write_only=True)
    new_password = serializers.CharField(write_only=True)

    def validate_old_password(self, value):
        user = self.context['request'].user
        if not user.check_password(value):
            raise serializers.ValidationError("Old password is incorrect")
        return value

    def save(self):
        user = self.context['request'].user
        user.set_password(self.validated_data['new_password'])
        user.save()