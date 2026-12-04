from django.urls import path
from . import api_views

urlpatterns = [
    path('api/gifts/', api_views.api_gifts, name='api_gifts'),
    path('api/gifts/<int:gift_id>/', api_views.api_gift_detail, name='api_gift_detail'),
    path('api/auth/login/', api_views.api_login, name='api_login'),
    path('api/auth/register/', api_views.api_register, name='api_register'),
    path('api/auth/logout/', api_views.api_logout, name='api_logout'),
    path('api/auth/me/', api_views.api_me, name='api_me'),
    path('api/orders/', api_views.api_orders, name='api_orders'),
]
