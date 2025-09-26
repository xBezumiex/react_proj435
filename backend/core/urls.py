from django.urls import path
from .views import RegisterView, NoteListCreateView, NoteRetrieveUpdateDestroyView, UserMeView
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('notes/', NoteListCreateView.as_view(), name='notes_list_create'),
    path('notes/<int:pk>/', NoteRetrieveUpdateDestroyView.as_view(), name='note_detail'),
    path('users/me/', UserMeView.as_view(), name='user_me'),
]
