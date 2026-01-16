from django.urls import path
from .views import debate_view

urlpatterns = [
    path("debate/", debate_view),
]

