from django.shortcuts import render
# Create your views here.
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from .serializers import AdminRegistrationSerializer, AdminLoginSerializer
from appointments.models import Doctor
from .serializers import DoctorSerializer
class AdminRegistrationView(generics.CreateAPIView):
    serializer_class = AdminRegistrationSerializer
    permission_classes = [permissions.AllowAny]

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            refresh = RefreshToken.for_user(user)
            return Response({
                'message': 'Admin registered successfully',
                'refresh': str(refresh),
                'access': str(refresh.access_token),
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class AdminLoginView(generics.GenericAPIView):
    serializer_class = AdminLoginSerializer
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            user = serializer.validated_data
            refresh = RefreshToken.for_user(user)
            return Response({
                'message': 'Login successful',
                'refresh': str(refresh),
                'access': str(refresh.access_token),
            })
        return Response(serializer.errors, status=status.HTTP_401_UNAUTHORIZED)

class AdminDashboardView(generics.GenericAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        if request.user.role != 'admin':
            return Response({'error': 'You are not authorized'}, status=status.HTTP_403_FORBIDDEN)

        # Sirf admin name bhej rahe hain, kyunki doctors/appointments zero hain
        data = {
            'message': f'Welcome {request.user.username}!',
            'admin_name': request.user.username,
        }
        return Response(data)
class IsAdminUser(permissions.BasePermission):
    """Custom permission: sirf admin allowed"""
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == 'admin'

class DoctorListCreateView(generics.ListCreateAPIView):
    """GET (list) aur POST (create) doctors"""
    queryset = Doctor.objects.all()
    serializer_class = DoctorSerializer
    permission_classes = [IsAdminUser]

class DoctorRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    """GET (single), PUT, PATCH, DELETE doctor"""
    queryset = Doctor.objects.all()
    serializer_class = DoctorSerializer
    permission_classes = [IsAdminUser]