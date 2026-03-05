# from rest_framework import serializers
# from appointments.models import User
# from django.contrib.auth import authenticate
# from appointments.models import Doctor
# class AdminRegistrationSerializer(serializers.ModelSerializer):
#     password = serializers.CharField(write_only=True, style={'input_type': 'password'})

#     class Meta:
#         model = User
#         fields = ['username', 'email', 'password']

#     def create(self, validated_data):
#         user = User.objects.create_user(
#             username=validated_data['username'],
#             email=validated_data.get('email', ''),
#             password=validated_data['password'],
#             role='admin'  # role admin set karo
#         )
#         return user

# class AdminLoginSerializer(serializers.Serializer):
#     username = serializers.CharField()
#     password = serializers.CharField(write_only=True, style={'input_type': 'password'})

#     def validate(self, data):
#         username = data.get('username')
#         password = data.get('password')
#         user = authenticate(username=username, password=password)
#         if user and user.is_active and user.role == 'admin':
#             return user
#         raise serializers.ValidationError("Invalid credentials or not an admin")
# class DoctorSerializer(serializers.ModelSerializer):
#     # Write-only fields – now optional so update works without them
#     username = serializers.CharField(write_only=True, required=False)
#     password = serializers.CharField(write_only=True, style={'input_type': 'password'}, required=False)
#     email = serializers.EmailField(write_only=True, required=False)

#     # Read-only display fields
#     username_display = serializers.CharField(source='user.username', read_only=True)
#     email_display = serializers.EmailField(source='user.email', read_only=True)

#     # Availability fields
#     available_days = serializers.CharField(required=False, default='Mon,Tue,Wed,Thu,Fri')
#     start_time = serializers.TimeField(required=False, default='09:00:00')
#     end_time = serializers.TimeField(required=False, default='17:00:00')
#     slot_duration = serializers.IntegerField(required=False, default=30)
#     has_lunch_break = serializers.BooleanField(required=False, default=True)
#     lunch_start = serializers.TimeField(required=False, default='13:00:00', allow_null=True)
#     lunch_end = serializers.TimeField(required=False, default='14:00:00', allow_null=True)
#     profile_image = serializers.ImageField(required=False, allow_null=True)

#     class Meta:
#         model = Doctor
#         fields = [
#             'id', 'name', 'specialization', 'experience', 'fee',
#             'username', 'password', 'email',           # write-only
#             'username_display', 'email_display',       # read-only
#             'available_days', 'start_time', 'end_time', 'slot_duration',
#             'has_lunch_break', 'lunch_start', 'lunch_end',
#             'profile_image'
#         ]
#         read_only_fields = ['id', 'username_display', 'email_display']
#     def create(self, validated_data):
#         # Image alag se handle karo
#         profile_image = validated_data.pop('profile_image', None)

#         username = validated_data.pop('username')
#         password = validated_data.pop('password')
#         email = validated_data.pop('email', '')

#         user = User.objects.create_user(
#             username=username,
#             password=password,
#             email=email,
#             role='doctor'
#         )

#         doctor = Doctor.objects.create(user=user, **validated_data)

#         if profile_image:
#             doctor.profile_image = profile_image
#             doctor.save()

#         return doctor

#     def update(self, instance, validated_data):
#         # Agar username/password/email bheja ho to user update karo
#         user_data = {}
#         if 'username' in validated_data:
#             user_data['username'] = validated_data.pop('username')
#         if 'email' in validated_data:
#             user_data['email'] = validated_data.pop('email')
#         if 'password' in validated_data:
#             user_data['password'] = validated_data.pop('password')
#         if user_data:
#             user = instance.user
#             if 'username' in user_data:
#                 user.username = user_data['username']
#             if 'email' in user_data:
#                 user.email = user_data['email']
#             if 'password' in user_data:
#                 user.set_password(user_data['password'])
#             user.save()

#         # Image field alag se handle karo
#         profile_image = validated_data.pop('profile_image', None)
#         if profile_image:
#             instance.profile_image = profile_image

#         # Baaki fields update karo
#         return super().update(instance, validated_data)
from rest_framework import serializers
from appointments.models import User, Doctor
from django.contrib.auth import authenticate

class AdminRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, style={'input_type': 'password'})

    class Meta:
        model = User
        fields = ['username', 'email', 'password']

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email', ''),
            password=validated_data['password'],
            role='admin'
        )
        return user

class AdminLoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField(write_only=True, style={'input_type': 'password'})

    def validate(self, data):
        username = data.get('username')
        password = data.get('password')
        user = authenticate(username=username, password=password)
        if user and user.is_active and user.role == 'admin':
            return user
        raise serializers.ValidationError("Invalid credentials or not an admin")

class DoctorSerializer(serializers.ModelSerializer):
    # Write‑only fields (optional for updates)
    username = serializers.CharField(write_only=True, required=False)
    password = serializers.CharField(write_only=True, style={'input_type': 'password'}, required=False)
    email = serializers.EmailField(write_only=True, required=False)

    # Read‑only display fields
    username_display = serializers.CharField(source='user.username', read_only=True)
    email_display = serializers.EmailField(source='user.email', read_only=True)

    # Availability fields
    available_days = serializers.CharField(required=False, default='Mon,Tue,Wed,Thu,Fri')
    start_time = serializers.TimeField(required=False, default='09:00:00')
    end_time = serializers.TimeField(required=False, default='17:00:00')
    slot_duration = serializers.IntegerField(required=False, default=30)
    has_lunch_break = serializers.BooleanField(required=False, default=True)
    lunch_start = serializers.TimeField(required=False, default='13:00:00', allow_null=True)
    lunch_end = serializers.TimeField(required=False, default='14:00:00', allow_null=True)
    profile_image = serializers.ImageField(required=False, allow_null=True)

    class Meta:
        model = Doctor
        fields = [
            'id', 'name', 'specialization', 'experience', 'fee',
            'username', 'password', 'email',           # write‑only
            'username_display', 'email_display',       # read‑only
            'available_days', 'start_time', 'end_time', 'slot_duration',
            'has_lunch_break', 'lunch_start', 'lunch_end',
            'profile_image'
        ]
        read_only_fields = ['id', 'username_display', 'email_display']

    def create(self, validated_data):
        profile_image = validated_data.pop('profile_image', None)
        username = validated_data.pop('username')
        password = validated_data.pop('password')
        email = validated_data.pop('email', '')

        user = User.objects.create_user(
            username=username,
            password=password,
            email=email,
            role='doctor'
        )
        doctor = Doctor.objects.create(user=user, **validated_data)
        if profile_image:
            doctor.profile_image = profile_image
            doctor.save()
        return doctor

    def update(self, instance, validated_data):
        user = instance.user

        # Update user fields only if a non‑empty value is provided
        username = validated_data.pop('username', None)
        if username and username.strip():
            user.username = username

        email = validated_data.pop('email', None)
        if email and email.strip():
            user.email = email

        password = validated_data.pop('password', None)
        if password and password.strip():
            user.set_password(password)

        # Save user if any field changed
        if any([username, email, password]):
            user.save()

        # Update image
        profile_image = validated_data.pop('profile_image', None)
        if profile_image:
            instance.profile_image = profile_image

        # Update remaining doctor fields
        return super().update(instance, validated_data)