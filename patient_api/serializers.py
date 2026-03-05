from rest_framework import serializers
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from appointments.models import User, Patient, Doctor, Appointment
from datetime import datetime, timedelta, date, time

class PatientRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, style={'input_type': 'password'})
    name = serializers.CharField(write_only=True)
    age = serializers.IntegerField(write_only=True)
    gender = serializers.CharField(write_only=True)
    phone = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'name', 'age', 'gender', 'phone']

    def create(self, validated_data):
        # Extract patient data
        name = validated_data.pop('name')
        age = validated_data.pop('age')
        gender = validated_data.pop('gender')
        phone = validated_data.pop('phone')

        # Create User with role patient
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email', ''),
            password=validated_data['password'],
            role='patient'
        )

        # Create Patient profile linked to user
        Patient.objects.create(
            user=user,
            name=name,
            age=age,
            gender=gender,
            phone=phone
        )
        return user

class PatientLoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField(write_only=True, style={'input_type': 'password'})

    def validate(self, data):
        username = data.get('username')
        password = data.get('password')
        user = authenticate(username=username, password=password)
        if user and user.is_active and user.role == 'patient':
            return user
        raise serializers.ValidationError("Invalid credentials or not a patient")

class DoctorListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Doctor
        fields = ['id', 'name', 'specialization', 'experience', 'fee', 'profile_image']

class DoctorDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = Doctor
        fields = [
            'id', 'name', 'specialization', 'experience', 'fee',
            'available_days', 'start_time', 'end_time', 'slot_duration',
            'has_lunch_break', 'lunch_start', 'lunch_end',
            'profile_image'
        ] # add more fields if available (clinic address etc.)

class AppointmentBookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Appointment
        fields = ['doctor', 'appointment_date', 'appointment_time', 'reason']
        extra_kwargs = {'reason': {'required': False}}

    def validate(self, data):
        # Check if doctor exists
        doctor = data['doctor']
        appointment_date = data['appointment_date']
        appointment_time = data['appointment_time']

        # Check if slot is already booked
        if Appointment.objects.filter(
            doctor=doctor,
            appointment_date=appointment_date,
            appointment_time=appointment_time
        ).exists():
            raise serializers.ValidationError("This slot is already booked.")
        return data

class AppointmentListSerializer(serializers.ModelSerializer):
    doctor_name = serializers.CharField(source='doctor.name')
    doctor_specialization = serializers.CharField(source='doctor.specialization')

    class Meta:
        model = Appointment
        fields = ['id', 'doctor_name', 'doctor_specialization', 'appointment_date', 'appointment_time', 'status', 'reason']

class PatientProfileSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    email = serializers.EmailField(source='user.email', read_only=True)

    class Meta:
        model = Patient
        fields = ['id', 'name', 'age', 'gender', 'phone', 'username', 'email']

class ChangePasswordSerializer(serializers.Serializer):
    old_password = serializers.CharField(write_only=True, style={'input_type': 'password'})
    new_password = serializers.CharField(write_only=True, style={'input_type': 'password'})

    def validate_old_password(self, value):
        user = self.context['request'].user
        if not user.check_password(value):
            raise serializers.ValidationError("Old password is incorrect")
        return value

    def save(self):
        user = self.context['request'].user
        user.set_password(self.validated_data['new_password'])
        user.save()