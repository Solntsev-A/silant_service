from rest_framework import serializers

from machines.models import Machine
from maintenance.models import Maintenance
from claims.models import Claim
from directories.models import *
from users.models import User


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'first_name', 'last_name']


class BaseDirectorySerializer(serializers.ModelSerializer):
    class Meta:
        fields = '__all__'


class TechniqueModelSerializer(serializers.ModelSerializer):
    class Meta:
        model = TechniqueModel
        fields = '__all__'


class EngineModelSerializer(serializers.ModelSerializer):
    class Meta:
        model = EngineModel
        fields = '__all__'


class TransmissionModelSerializer(serializers.ModelSerializer):
    class Meta:
        model = TransmissionModel
        fields = '__all__'


class DriveAxleModelSerializer(serializers.ModelSerializer):
    class Meta:
        model = DriveAxleModel
        fields = '__all__'


class SteeringAxleModelSerializer(serializers.ModelSerializer):
    class Meta:
        model = SteeringAxleModel
        fields = '__all__'


class ServiceCompanySerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceCompany
        fields = '__all__'


class MaintenanceTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = MaintenanceType
        fields = '__all__'


class FailureNodeSerializer(serializers.ModelSerializer):
    class Meta:
        model = FailureNode
        fields = '__all__'


class RepairMethodSerializer(serializers.ModelSerializer):
    class Meta:
        model = RepairMethod
        fields = '__all__'
        

class MachineReadSerializer(serializers.ModelSerializer):
    technique_model = TechniqueModelSerializer()
    engine_model = EngineModelSerializer()
    transmission_model = TransmissionModelSerializer()
    drive_axle_model = DriveAxleModelSerializer()
    steering_axle_model = SteeringAxleModelSerializer()
    service_company = ServiceCompanySerializer()
    client = UserSerializer()
    

    class Meta:
        model = Machine
        fields = '__all__'


class MachineWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Machine
        fields = '__all__'

class MachinePublicSerializer(serializers.ModelSerializer):
    technique_model = TechniqueModelSerializer()
    engine_model = EngineModelSerializer()
    transmission_model = TransmissionModelSerializer()
    drive_axle_model = DriveAxleModelSerializer()
    steering_axle_model = SteeringAxleModelSerializer()
    class Meta:
        model = Machine
        fields = [
            'id',
            'serial_number',
            'technique_model',
            'engine_model',
            'engine_serial_number',
            'transmission_model',
            'transmission_serial_number',
            'drive_axle_model',
            'drive_axle_serial_number',
            'steering_axle_model',
            'steering_axle_serial_number',
        ]



class MaintenanceReadSerializer(serializers.ModelSerializer):
    maintenance_type = MaintenanceTypeSerializer()
    service_company = ServiceCompanySerializer()
    machine = MachinePublicSerializer()

    class Meta:
        model = Maintenance
        fields = '__all__'


class MaintenanceWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Maintenance
        fields = '__all__'


class ClaimReadSerializer(serializers.ModelSerializer):
    failure_node = FailureNodeSerializer()
    repair_method = RepairMethodSerializer()
    service_company = ServiceCompanySerializer()
    machine = MachinePublicSerializer()

    class Meta:
        model = Claim
        fields = '__all__'


class ClaimWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Claim
        fields = '__all__'