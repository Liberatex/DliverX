from django.db import models
from django.contrib.auth.models import User

# Create your models here.
class Cutsomer(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    avatar = models.ImageField(upload_to='customer/avatars/', blank=True, null=True)

    