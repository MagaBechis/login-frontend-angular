from django.db import models
from django.contrib.auth.models import User
from encrypted_model_fields.fields import EncryptedCharField
import random
import string

# Create your models here.

class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    encrypted_info = EncryptedCharField(max_length=100)  # Example encrypted field
    def __str__(self):
     return f"Perfil de {self.user.username}"

class PasswordResetOTP(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    otp_code = models.CharField(max_length=6, blank=True, null=True)
    created_at = models.DateTimeField(auto_now=True)

    def generate_otp(self):
        # Genera 6 números aleatorios y los guarda.
        self.otp_code = ''.join(random.choices(string.digits, k=6))
        self.save()

    def __str__(self):
        return f"OTP para {self.user.username}: {self.otp_code}"