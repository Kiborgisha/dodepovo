# main/urls.py
from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('register/', views.register_view, name='register'),
    path('login/', views.login_view, name='login'),
    path('logout/', views.logout_view, name='logout'),
    path('disclaimer/', views.disclaimer_view, name='disclaimer'),
    
    # === API ===
    path('api/save-inventory/', views.save_inventory_api, name='api_save_inventory'),
    path('api/load-inventory/', views.load_inventory_api, name='api_load_inventory'),
]