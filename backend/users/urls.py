from django.urls import path
from .views import CreateUserView, CustomTokenView, GetUsersView, SendFriendRequest, AcceptFriendRequest, GetPendingFriendRequests, GetFriends, MeView
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path("/auth/register/", CreateUserView.as_view(), name='register'),
    path("/auth/token/", CustomTokenView.as_view(), name='get_token'),
    path("/auth/token/refresh/", TokenRefreshView.as_view(), name='refresh'),
    path("/me/", MeView.as_view(), name="me"),
    path("/", GetUsersView.as_view(), name='users'),
    path("/friends/send/<str:user_id>/",
         SendFriendRequest.as_view(), name='send-friend-request'),
    path("/friends/accept/<int:pk>/", AcceptFriendRequest.as_view(),
         name='accept-friend-request'),
    path("/friends/reject/<int:pk>/", AcceptFriendRequest.as_view(),
         name='reject-friend-request'),
    path("/friends/pending/", GetPendingFriendRequests.as_view(),
         name='get-pending-requests'),
    path("/friends/list/", GetFriends, name='get-feirnds'),


]
