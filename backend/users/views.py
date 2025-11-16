from django.shortcuts import render
from .models import UserProfile, FriendRequest
from .serializers import UserProfileSerializer, UserProfileRegister, CustomTokenObtainPairSerializer, FriendRequestCreateSerializer, FriendRequestAcceptSerializer, FriendRequestSerializer, FriendRequestRejectSerializer, GetFriendsSerializer
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework import generics
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.db.models import Q


# Create your views here.

class CreateUserView(generics.CreateAPIView):
    queryset = UserProfile.objects.all()
    serializer_class = UserProfileRegister
    permission_classes = [AllowAny]


class CustomTokenView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer

# get All users


class GetUsersView(generics.ListAPIView):
    def get_queryset(self):
        if self.request.query_params['search']:
            users = UserProfile.objects.filter(
                username__icontains=self.request.query_params['search'])
            return users
        else:
            users = UserProfile.objects.all()
            return users

    serializer_class = UserProfileSerializer
    permission_classes = [IsAuthenticated]


class SendFriendRequest(generics.CreateAPIView):
    queryset = FriendRequest.objects.all()
    serializer_class = FriendRequestCreateSerializer
    permission_classes = [IsAuthenticated]

    def get_serializer_context(self):
        return {"sender": self.request.user, 'reciever': self.kwargs['user_id']}


class AcceptFriendRequest(generics.UpdateAPIView):
    queryset = FriendRequest.objects.all()
    serializer_class = FriendRequestAcceptSerializer
    permission_classes = [IsAuthenticated]

    def get_serializer_context(self):
        return {
            "accepter": self.request.user,
        }


class RejectFriendRequest(generics.UpdateAPIView):
    queryset = FriendRequest.objects.all()
    serializer_class = FriendRequestRejectSerializer
    permission_classes = [IsAuthenticated]

    def get_serializer_context(self):
        return {
            "accepter": self.request.user,
        }


class GetPendingFriendRequests(generics.ListAPIView):
    def get_queryset(self):
        friend_requests = FriendRequest.objects.filter(
            sender=self.request.user)
        return friend_requests
    serializer_class = FriendRequestSerializer
    permission_classes = [IsAuthenticated]


@api_view(['GET'])
def GetFriends(request):
    friends = FriendRequest.objects.select_related("sender", "receiver").filter(
        Q(sender=request.user, status='accepted') |
        Q(receiver=request.user, status='accepted')
    )

    serializer = GetFriendsSerializer(
        friends, many=True, context={"user": request.user})
    return Response(serializer.data, status=200)
