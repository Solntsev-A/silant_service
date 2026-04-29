from django.contrib.auth.models import AbstractUser
from django.db import models
from directories.models import ServiceCompany

class User(AbstractUser):
    ROLE_CHOICES = (
        ('client', 'Клиент'),
        ('service', 'Сервисная организация'),
        ('manager', 'Менеджер'),
    )

    role = models.CharField(max_length=20, choices=ROLE_CHOICES)
    
    service_company = models.ForeignKey(
        ServiceCompany,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='users'
    )