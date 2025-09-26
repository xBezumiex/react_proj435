from django.contrib import admin
from django.urls import path, include
from django.views.generic import RedirectView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('core.urls')),  # Все API доступны через /api/
    path('', RedirectView.as_view(url='/admin/', permanent=False)),  # редирект с корня на админку
]
