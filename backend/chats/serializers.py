from rest_framework import serializers
from .models import ChatRoom,Message

class ChatRoomSerializer(serializers.ModelSerializer):
    class Meta:
        model=ChatRoom
        fields=['unique_id','user1','user2','created_at']

class FriendRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model=Message
        fields=['id','chat_room','user','content','file','created_at']        
