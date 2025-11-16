from django.urls import path
from .views import GetChatRoomList, GetChatRoomMessages, SendMessage

urlpatterns = [
    path("/", GetChatRoomList.as_view(), name='get-chats'),
    path("/<uuid:chat_room_id>/messages/",
         GetChatRoomMessages.as_view(), name='get-messages'),
    path("/<uuid:chat_room_id>/messages/send/",
         SendMessage.as_view(), name='send-message')
]
