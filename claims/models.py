from django.db import models
from machines.models import Machine
from directories.models import FailureNode, RepairMethod, ServiceCompany


class Claim(models.Model):
    failure_date = models.DateField()
    operating_time = models.IntegerField()

    failure_node = models.ForeignKey(FailureNode, on_delete=models.SET_NULL, null=True)

    description = models.TextField()
    repair_method = models.ForeignKey(RepairMethod, on_delete=models.SET_NULL, null=True)

    spare_parts = models.TextField(blank=True)

    recovery_date = models.DateField()

    downtime = models.IntegerField(blank=True, null=True)

    machine = models.ForeignKey(Machine, on_delete=models.CASCADE, related_name='claims')
    service_company = models.ForeignKey(ServiceCompany, on_delete=models.SET_NULL, null=True)

    def save(self, *args, **kwargs):
        if self.failure_date and self.recovery_date:
            self.downtime = (self.recovery_date - self.failure_date).days
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.machine} - {self.failure_date}"