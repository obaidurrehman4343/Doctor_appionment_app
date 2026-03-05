from django.db import models
from django.utils import timezone
from django.core.exceptions import ValidationError
from django.contrib.auth.models import AbstractUser


class User(AbstractUser):
    ROLE_CHOICES = [
        ('admin', 'Admin'),
        ('doctor', 'Doctor'),
        ('patient', 'Patient'),
    ]
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='patient')

    def __str__(self):
        return f"{self.username} ({self.role})"


class Doctor(models.Model):
    user = models.OneToOneField(
        User, on_delete=models.CASCADE,
        null=True, blank=True, related_name='doctor_profile'
    )
    name = models.CharField(max_length=100)
    specialization = models.CharField(max_length=100)
    experience = models.IntegerField()
    fee = models.DecimalField(max_digits=8, decimal_places=2)
    image = models.ImageField(upload_to='photos/')
    available_days = models.CharField(max_length=100,default="Mon-Tue,Wed-Thu-Fri-Sat-Sun")
    start_time = models.TimeField(default='09:00:00')
    end_time = models.TimeField(default='17:00:00')
    slot_duration = models.IntegerField(default=30, help_text="Minutes per slot")
    has_lunch_break = models.BooleanField(default=True)
    lunch_start = models.TimeField(default='13:00:00', null=True, blank=True)
    lunch_end = models.TimeField(default='14:00:00', null=True, blank=True)

    profile_image = models.ImageField(
        upload_to='doctor_images/',  # Images yahan save hongi
        null=True, 
        blank=True,
        default='doctor_images/default-doctor.png'  # Default image (optional)
    )

    def __str__(self):
        return self.name
    
    def get_available_days_list(self):
        """Returns list of available days"""
        return self.available_days.split(',')

    


class Patient(models.Model):
    user = models.OneToOneField(
        User, on_delete=models.CASCADE,
        null=True, blank=True, related_name='patient_profile'
    )
    name = models.CharField(max_length=100)
    age = models.IntegerField()
    gender = models.CharField(max_length=100)
    phone = models.CharField(max_length=15)

    def __str__(self):
        return self.name


class Appointment(models.Model):
    STATUS_CHOICES = [
        ('Pending', 'Pending'),
        ('Approved', 'Approved'),
        ('Completed', 'Completed'),
        ('Cancelled', 'Cancelled'),
    ]

    doctor = models.ForeignKey(Doctor, on_delete=models.CASCADE, related_name='appointments')
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE, related_name='appointments')
    appointment_date = models.DateField()
    appointment_time = models.TimeField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Pending')
    ctime = models.DateTimeField(auto_now_add=True)
    reason = models.TextField(blank=True, null=True)

    def clean(self):
        if Appointment.objects.filter(
            doctor=self.doctor,
            appointment_date=self.appointment_date,
            appointment_time=self.appointment_time
        ).exclude(id=self.id).exists():
            raise ValidationError("This doctor already has an appointment at this time.")

    def __str__(self):
        return f"{self.patient.name} | Dr. {self.doctor.name} | {self.appointment_date} | {self.status}"