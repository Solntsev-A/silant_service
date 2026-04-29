from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from .views import *

router = DefaultRouter()
router.register('machines', MachineViewSet)
router.register(r'maintenance', MaintenanceViewSet)
router.register('claims', ClaimViewSet)
router.register('technique-models', TechniqueModelViewSet)
router.register('engine-models', EngineModelViewSet)
router.register('transmission-models', TransmissionModelViewSet)
router.register('drive-axle-models', DriveAxleModelViewSet)
router.register('steering-axle-models', SteeringAxleModelViewSet)
router.register('maintenance-types', MaintenanceTypeViewSet)
router.register('failure-nodes', FailureNodeViewSet)
router.register('repair-methods', RepairMethodViewSet)
router.register('service-companies', ServiceCompanyViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('search/', MachineSearchView.as_view()),
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('clients/', ClientListView.as_view()),

    path('me/', me),
]