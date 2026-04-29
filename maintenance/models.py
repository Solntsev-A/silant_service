from django.db import models
from machines.models import Machine
from directories.models import MaintenanceType, ServiceCompany


class Maintenance(models.Model):
    maintenance_type = models.ForeignKey(MaintenanceType, on_delete=models.SET_NULL, null=True)
    date = models.DateField()

    operating_time = models.IntegerField()
    order_number = models.CharField(max_length=100)
    order_date = models.DateField()

    organization = models.CharField(max_length=255)

    machine = models.ForeignKey(Machine, on_delete=models.CASCADE, related_name='maintenances')
    service_company = models.ForeignKey(ServiceCompany, on_delete=models.SET_NULL, null=True)

    def __str__(self):
        return f"{self.machine} - {self.date}"