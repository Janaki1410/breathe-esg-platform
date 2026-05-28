from django.urls import path
from .views import *

urlpatterns = [

    path(
        'records/',
        get_records
    ),

    path(
        'approve/<int:pk>/',
        approve_record
    ),

    path(
        'reject/<int:pk>/',
        reject_record
    ),
]