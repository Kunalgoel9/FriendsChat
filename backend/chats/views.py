from django.shortcuts import render
from .models import ChatRoom, Message
from .serializers import ChatRoomSerializer, MessagetSerializer, SendMessageSerializer
from rest_framework import generics
from django.db.models import Q
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import ValidationError, PermissionDenied
# Create your views here.


class GetChatRoomList(generics.ListAPIView):
    def get_queryset(self):
        chats = ChatRoom.objects.filter(
            Q(user1=self.request.user) | Q(user2=self.request.user))
        return chats
    serializer_class = ChatRoomSerializer
    permission_classes = [IsAuthenticated]


class GetChatRoomMessages(generics.ListAPIView):
    serializer_class = MessagetSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        chat_room_id = self.kwargs["chat_room_id"]

        try:
            chat_room = ChatRoom.objects.get(unique_id=chat_room_id)
        except ChatRoom.DoesNotExist:
            raise ValidationError("Chat room not found")

        # check permission
        if chat_room.user1 != self.request.user and chat_room.user2 != self.request.user:
            raise PermissionDenied("Not Authorized")

        return Message.objects.filter(chat_room=chat_room).order_by("created_at")


class SendMessage(generics.CreateAPIView):
    serializer_class = SendMessageSerializer
    permission_classes = [IsAuthenticated]

    def get_serializer_context(self):
        chat_room_id = self.kwargs["chat_room_id"]
        user = self.request.user

        # Validate chatroom
        try:
            chatroom = ChatRoom.objects.get(unique_id=chat_room_id)
        except ChatRoom.DoesNotExist:
            raise ValidationError("Chat room not found")

        # Check membership
        if chatroom.user1 != user and chatroom.user2 != user:
            raise PermissionDenied("Not allowed")

        return {
            "sender": user,
            "chatroom": chatroom
        }
