from django.contrib import admin
from .models import Item, Order


@admin.register(Item)
class ItemAdmin(admin.ModelAdmin):
    list_display = ['id', 'name', 'category', 'occasion', 'price']
    list_filter = ['category', 'occasion']
    search_fields = ['name', 'description', 'tag']


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ['id', 'user', 'total_amount', 'payment_method', 'payment_status', 'timestamp']
    list_filter = ['payment_status', 'timestamp']
    search_fields = ['user__username', 'payment_method']