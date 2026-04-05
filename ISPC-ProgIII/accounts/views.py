from django.shortcuts import render
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from rest_framework_simplejwt.tokens import RefreshToken
from .serializers import RegisterSerializer, UserSerializer
from .models import PasswordResetOTP
# Create your views here.

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = (AllowAny,)
    serializer_class = RegisterSerializer

class LoginView(APIView):
    permission_classes = (AllowAny,)

    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')
        user = authenticate(username=username, password=password)
        if user:
            refresh = RefreshToken.for_user(user)
            return Response({
                'refresh': str(refresh),
                'access': str(refresh.access_token),
                'user': UserSerializer(user).data
            })
        return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)

class RequestOTPView(APIView):
    permission_classes = (AllowAny,)

    def post(self, request):
        email = request.data.get('email')
        
        try:
            #buscamos al usuario por su email
            user = User.objects.get(email=email)
            #buscamos si ya tiene un OTP o creamos uno
            otp_obj, created = PasswordResetOTP.objects.get_or_create(user=user)
            otp_obj.generate_otp()

            #Imprimir en consola
            print("\n" + "!" * 50)
            print(f"ALERTA DE SEGURIDAD - RECUPERACIÓN")
            print(f"CÓDIGO GENERADO PARA: {user.username}")
            print(f"CÓDIGO OTP: {otp_obj.otp_code}")
            print("!" * 50 + "\n")

            return Response({"message": "Código generado. Revise la consola del servidor."}, status=status.HTTP_200_OK)

        except User.objects.DoesNotExist:
            return Response({"error": "El correo electrónico no está registrado."}, status=status.HTTP_404_NOT_FOUND)
