import django_filters
from machines.models import Machine
from maintenance.models import Maintenance
from claims.models import Claim


class MachineFilter(django_filters.FilterSet):
    technique_model = django_filters.CharFilter(field_name='technique_model__name', lookup_expr='icontains')
    engine_model = django_filters.CharFilter(field_name='engine_model__name', lookup_expr='icontains')
    transmission_model = django_filters.CharFilter(field_name='transmission_model__name', lookup_expr='icontains')

    drive_axle_model = django_filters.CharFilter(field_name='drive_axle_model__name', lookup_expr='icontains')
    steering_axle_model = django_filters.CharFilter(field_name='steering_axle_model__name', lookup_expr='icontains')

    class Meta:
        model = Machine
        fields = [
            'technique_model',
            'engine_model',
            'transmission_model',
            'drive_axle_model',
            'steering_axle_model',
        ]


class MaintenanceFilter(django_filters.FilterSet):
    maintenance_type = django_filters.NumberFilter(field_name='maintenance_type__id')
    machine_serial = django_filters.CharFilter(field_name='machine__serial_number', lookup_expr='icontains')
    service_company = django_filters.NumberFilter(field_name='service_company__id')
    machine = django_filters.NumberFilter(field_name='machine__id')

    class Meta:
        model = Maintenance
        fields = [
            'maintenance_type',
            'machine_serial',
            'service_company',
            'machine',
        ]


class ClaimFilter(django_filters.FilterSet):
    failure_node = django_filters.NumberFilter(field_name='failure_node__id')
    repair_method = django_filters.NumberFilter(field_name='repair_method__id')
    service_company = django_filters.NumberFilter(field_name='service_company__id')
    machine_serial = django_filters.CharFilter(field_name='machine__serial_number', lookup_expr='icontains')
    machine = django_filters.NumberFilter(field_name='machine__id')

    class Meta:
        model = Claim
        fields = [
            'failure_node',
            'repair_method',
            'service_company',
            'machine_serial',
            'machine',
        ]