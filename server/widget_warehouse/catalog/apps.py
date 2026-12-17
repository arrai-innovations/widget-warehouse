from django.apps import AppConfig


class CatalogConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "widget_warehouse.catalog"

    def ready(self):
        from vueda.info import register, register_serializer

        from .serializers import (
            InventoryRecordSerializer,
            PromotionSerializer,
            PurchaseOrderLineSerializer,
            PurchaseOrderSerializer,
            PurchaseOrderStateCountSerializer,
            SupplierPriceSerializer,
            SupplierSerializer,
            WarehouseSerializer,
            WidgetCategorySerializer,
            WidgetSerializer,
            WidgetVariantSerializer,
        )
        from .viewsets import (
            InventoryRecordViewSet,
            PromotionViewSet,
            PurchaseOrderStateCountViewSet,
            PurchaseOrderViewSet,
            SupplierPriceViewSet,
            SupplierViewSet,
            WarehouseViewSet,
            WidgetCategoryViewSet,
            WidgetVariantViewSet,
            WidgetViewSet,
        )

        register(InventoryRecordSerializer, InventoryRecordViewSet)
        register(PromotionSerializer, PromotionViewSet)
        register(PurchaseOrderSerializer, PurchaseOrderViewSet)
        register_serializer(PurchaseOrderLineSerializer)
        register(PurchaseOrderStateCountSerializer, PurchaseOrderStateCountViewSet)
        register(SupplierPriceSerializer, SupplierPriceViewSet)
        register(SupplierSerializer, SupplierViewSet)
        register(WarehouseSerializer, WarehouseViewSet)
        register(WidgetCategorySerializer, WidgetCategoryViewSet)
        register(WidgetSerializer, WidgetViewSet)
        register(WidgetVariantSerializer, WidgetVariantViewSet)
