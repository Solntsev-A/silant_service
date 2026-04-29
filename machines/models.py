from django.db import models
from users.models import User
from directories.models import (
    TechniqueModel,
    EngineModel,
    TransmissionModel,
    DriveAxleModel,
    SteeringAxleModel,
    ServiceCompany
)


class Machine(models.Model):
    serial_number = models.CharField(max_length=100, unique=True)

    technique_model = models.ForeignKey(TechniqueModel, on_delete=models.SET_NULL, null=True)
    engine_model = models.ForeignKey(EngineModel, on_delete=models.SET_NULL, null=True)
    engine_serial_number = models.CharField(max_length=100)

    transmission_model = models.ForeignKey(TransmissionModel, on_delete=models.SET_NULL, null=True)
    transmission_serial_number = models.CharField(max_length=100)

    drive_axle_model = models.ForeignKey(DriveAxleModel, on_delete=models.SET_NULL, null=True)
    drive_axle_serial_number = models.CharField(max_length=100)

    steering_axle_model = models.ForeignKey(SteeringAxleModel, on_delete=models.SET_NULL, null=True)
    steering_axle_serial_number = models.CharField(max_length=100)

    supply_contract = models.CharField(max_length=255)
    shipment_date = models.DateField()

    consignee = models.CharField(max_length=255)
    delivery_address = models.CharField(max_length=255)

    equipment = models.TextField(blank=True)

    client = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='machines')
    service_company = models.ForeignKey(ServiceCompany, on_delete=models.SET_NULL, null=True)

    def __str__(self):
        return self.serial_number