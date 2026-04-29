from rest_framework import serializers
from .models import Maintenance


class MaintenanceSerializer(serializers.ModelSerializer):
    maintenance_type = serializers.SerializerMethodField()
    service_company = serializers.SerializerMethodField()
    machine = serializers.SerializerMethodField()
    machine_serial = serializers.CharField(source='machine.serial_number', read_only=True)

    class Meta:
        model = Maintenance
        fields = '__all__'

    def get_maintenance_type(self, obj):
        if obj.maintenance_type:
            return {
                "id": obj.maintenance_type.id,
                "name": obj.maintenance_type.name,
            }
        return None

    def get_service_company(self, obj):
        if obj.service_company:
            return {
                "id": obj.service_company.id,
                "name": obj.service_company.name,
            }
        return None

    def get_machine(self, obj):
        if obj.machine:
            return {
                "id": obj.machine.id,
            }
        return None