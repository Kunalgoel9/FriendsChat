from rest_framework import serializers
from .models import ChatRoom, Message
from users.serializers import UserProfileSerializer


class ChatRoomSerializer(serializers.ModelSerializer):
    other_user = serializers.SerializerMethodField()

    class Meta:
        model = ChatRoom
        fields = ['unique_id', 'other_user', 'created_at']

    def get_other_user(self, obj):
        request_user = self.context["request"].user
        other = obj.user1 if obj.user2 == request_user else obj.user2
        return UserProfileSerializer(other).data


class MessagetSerializer(serializers.ModelSerializer):
    user = UserProfileSerializer()

    class Meta:
        model = Message
        fields = ['id', 'chat_room', 'user', 'content', 'file', 'created_at']


class SendMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Message
        fields = ["id", "content", "file", "created_at"]

    def create(self, validated_data):
        sender = self.context["sender"]
        chatroom = self.context["chatroom"]

        return Message.objects.create(
            chat_room=chatroom,
            user=sender,
            **validated_data
        )
