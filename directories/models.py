from django.db import models


class BaseDirectory(models.Model):
    name = models.CharField(max_length=255)
    description = models.TextField(blank=True)

    class Meta:
        abstract = True

    def __str__(self):
        return self.name

class TechniqueModel(BaseDirectory):
    pass


class EngineModel(BaseDirectory):
    pass


class TransmissionModel(BaseDirectory):
    pass


class DriveAxleModel(BaseDirectory):
    pass


class SteeringAxleModel(BaseDirectory):
    pass


class MaintenanceType(BaseDirectory):
    pass


class FailureNode(BaseDirectory):
    pass


class RepairMethod(BaseDirectory):
    pass


class ServiceCompany(models.Model):
    name = models.CharField(max_length=255)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.name