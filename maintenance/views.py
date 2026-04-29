from rest_framework import viewsets, filters
from django_filters.rest_framework import DjangoFilterBackend

from .models import Maintenance
from .serializers import MaintenanceSerializer


class MaintenanceViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Maintenance.objects.select_related(
        'machine',
        'maintenance_type',
        'service_company'
    )

    serializer_class = MaintenanceSerializer

    filter_backends = [
        DjangoFilterBackend,
        filters.OrderingFilter,
        filters.SearchFilter,
    ]

    filterset_fields = {
        'maintenance_type': ['exact'],
        'service_company': ['exact'],
    }

    search_fields = [
        'machine__serial_number',
    ]

    ordering_fields = [
        'date',
        'operating_time',
        'order_date',
    ]

    ordering = ['-date']