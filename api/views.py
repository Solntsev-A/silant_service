from django.contrib.auth import authenticate
from rest_framework import viewsets, generics, status
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.exceptions import PermissionDenied
from rest_framework.decorators import api_view, permission_classes

from machines.models import Machine
from maintenance.models import Maintenance
from claims.models import Claim

from .serializers import *

from .filters import MachineFilter, MaintenanceFilter, ClaimFilter

from directories.models import (
    TechniqueModel,
    EngineModel,
    TransmissionModel,
    DriveAxleModel,
    SteeringAxleModel
)
from .serializers import (
    TechniqueModelSerializer,
    EngineModelSerializer,
    TransmissionModelSerializer,
    DriveAxleModelSerializer,
    SteeringAxleModelSerializer
)

from directories.models import MaintenanceType, FailureNode, RepairMethod
from .serializers import MaintenanceTypeSerializer, FailureNodeSerializer, RepairMethodSerializer

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def me(request):
    user = request.user

    role_display = {
        'client': 'Клиент',
        'service': 'Сервисная организация',
        'manager': 'Менеджер',
    }

    return Response({
        "username": user.username,
        "first_name": user.first_name,
        "last_name": user.last_name,
        "role": user.role,
        "role_display": role_display.get(user.role, user.role),
        "company_name": user.service_company.name if user.service_company else None,
        "service_company_id": user.service_company.id if user.service_company else None,
    })


class MachineViewSet(viewsets.ModelViewSet):
    queryset = Machine.objects.all()
    permission_classes = [IsAuthenticated]
    filterset_class = MachineFilter
    ordering = ['-shipment_date']

    def get_serializer_class(self):
        if self.action in ['list', 'retrieve']:
            return MachineReadSerializer
        return MachineWriteSerializer

    def get_queryset(self):
        queryset = Machine.objects.select_related(
            'technique_model',
            'engine_model',
            'transmission_model',
            'drive_axle_model',
            'steering_axle_model',
            'service_company',
            'client'
        )

    def perform_create(self, serializer):
        user = self.request.user

        if not user.is_authenticated:
            serial = self.request.query_params.get('serial_number')
            if serial:
                return queryset.filter(serial_number=serial)
            return queryset.none()

        if user.role == 'manager':
            return queryset

        if user.role == 'client':
            return queryset.filter(client=user)

        if user.role == 'service' and user.service_company:
            return queryset.filter(service_company=user.service_company)

        return queryset.none()
    def get_permissions(self):
        if self.action == 'list':
            return [AllowAny()]
        return [IsAuthenticated()]

    def retrieve(self, request, *args, **kwargs):
        machine = self.get_object()
        user = request.user

        if user.role == 'manager':
            return super().retrieve(request, *args, **kwargs)

        if user.role == 'client' and machine.client == user:
            return super().retrieve(request, *args, **kwargs)

        if user.role == 'service' and machine.service_company == user.service_company:
            return super().retrieve(request, *args, **kwargs)

        raise PermissionDenied("Нет доступа к этой машине")


class MachineSearchView(generics.ListAPIView):
    serializer_class = MachinePublicSerializer
    permission_classes = [AllowAny]
    filterset_class = MachineFilter

    def get_queryset(self):
        serial = self.request.query_params.get('serial_number')
        if serial:
            return Machine.objects.filter(serial_number=serial)
        return Machine.objects.none()


class MaintenanceViewSet(viewsets.ModelViewSet):
    queryset = Maintenance.objects.all()
    permission_classes = [IsAuthenticated]
    ordering = ['-date']
    filterset_class = MaintenanceFilter

    def get_serializer_class(self):
        if self.action in ['list', 'retrieve']:
            return MaintenanceReadSerializer
        return MaintenanceWriteSerializer

    def get_queryset(self):
        queryset = Maintenance.objects.select_related(
            'maintenance_type',
            'service_company',
            'machine'
        )
        user = self.request.user

        if user.role == 'manager':
            return queryset

        if user.role == 'client':
            return queryset.filter(machine__client=user)

        if user.role == 'service':
            return queryset.filter(service_company=user.service_company)

        return queryset.none()


class ClaimViewSet(viewsets.ModelViewSet):
    queryset = Claim.objects.all()
    permission_classes = [IsAuthenticated]
    filterset_class = ClaimFilter
    ordering = ['-failure_date']

    def get_serializer_class(self):
        if self.action in ['list', 'retrieve']:
            return ClaimReadSerializer
        return ClaimWriteSerializer

    def get_queryset(self):
        queryset = Claim.objects.select_related(
            'failure_node',
            'repair_method',
            'service_company',
            'machine'
        )
        user = self.request.user

        if user.role == 'manager':
            return queryset

        if user.role == 'client':
            return queryset.filter(machine__client=user)

        if user.role == 'service':
            return queryset.filter(service_company=user.service_company)

        return queryset.none()


class TechniqueModelViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = TechniqueModel.objects.all()
    serializer_class = TechniqueModelSerializer
    permission_classes = [AllowAny]


class EngineModelViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = EngineModel.objects.all()
    serializer_class = EngineModelSerializer
    permission_classes = [AllowAny]


class TransmissionModelViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = TransmissionModel.objects.all()
    serializer_class = TransmissionModelSerializer
    permission_classes = [AllowAny]


class DriveAxleModelViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = DriveAxleModel.objects.all()
    serializer_class = DriveAxleModelSerializer
    permission_classes = [AllowAny]


class SteeringAxleModelViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = SteeringAxleModel.objects.all()
    serializer_class = SteeringAxleModelSerializer
    permission_classes = [AllowAny]




class MaintenanceTypeViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = MaintenanceType.objects.all()
    serializer_class = MaintenanceTypeSerializer
    permission_classes = [IsAuthenticated]

class FailureNodeViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = FailureNode.objects.all()
    serializer_class = FailureNodeSerializer
    permission_classes = [IsAuthenticated]

class RepairMethodViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = RepairMethod.objects.all()
    serializer_class = RepairMethodSerializer
    permission_classes = [IsAuthenticated]

class ServiceCompanyViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = ServiceCompany.objects.all()
    serializer_class = ServiceCompanySerializer
    permission_classes = [IsAuthenticated]

class ClientListView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        if request.user.role != 'manager':
            return Response(status=403)
        clients = User.objects.filter(role='client')
        serializer = UserSerializer(clients, many=True)
        return Response(serializer.data)