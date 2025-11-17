from rest_framework import serializers
from .models import UserProfile, FriendRequest
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework.exceptions import ValidationError


class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserProfile
        fields = ['id', 'unique_id', 'username', 'role', 'avatar']


class UserProfileRegister(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = UserProfile
        fields = ["username", "password"]

    def create(self, validated_data):
        password = validated_data.pop("password")
        user = UserProfile(**validated_data)
        user.set_password(password)   # ⭐ HASH PASSWORD
        user.save()
        return user


class FriendRequestSerializer(serializers.ModelSerializer):
    sender = UserProfileSerializer()
    receiver = UserProfileSerializer()

    class Meta:
        model = FriendRequest
        fields = ['id', 'sender', 'receiver', 'status', 'created_at']


class GetFriendsSerializer(serializers.ModelSerializer):
    friend = serializers.SerializerMethodField()

    class Meta:
        model = FriendRequest
        fields = ['friend']

    def get_friend(self, obj):
        user = self.context['user']
        other = obj.receiver if obj.sender == user else obj.sender
        return UserProfileSerializer(other).data


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)

        # Add custom claims
        token['username'] = user.username
        token['role'] = user.role
        token['unique_id'] = str(user.unique_id)

        return token


class FriendRequestCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = FriendRequest
        fields = ['id', 'status', 'created_at']
        read_only_fields = ['id', 'status', 'created_at']

    def create(self, validated_data):
        sender = self.context.get('sender')
        receiver_uid = self.context.get('reciever')

        try:
            receiver = UserProfile.objects.get(unique_id=receiver_uid)
        except UserProfile.DoesNotExist:
            raise ValidationError("Receiver does not exist")

        if sender == receiver:
            raise ValidationError("Cannot send a request to yourself")

        if FriendRequest.objects.filter(sender=sender, receiver=receiver, status='pending').exists():
            raise ValidationError("Friend request already sent")

        if FriendRequest.objects.filter(sender=sender, receiver=receiver, status='accepted').exists():
            raise ValidationError("You are already friends")

        if FriendRequest.objects.filter(sender=receiver, receiver=sender, status='pending').exists():
            raise ValidationError(
                "They have already sent you a friend request")

        return FriendRequest.objects.create(sender=sender, receiver=receiver)


class FriendRequestAcceptSerializer(serializers.ModelSerializer):
    class Meta:
        model = FriendRequest
        fields = ['id', 'status', 'created_at']
        read_only_fields = ['id', 'status', 'created_at']

    def update(self, instance, validated_data):
        accepter = self.context['accepter']

        # receiver must match logged-in user
        if instance.receiver != accepter:
            raise ValidationError("You are not allowed to accept this request")

        if instance.status == "accepted":
            raise ValidationError("Already accepted")

        instance.status = "accepted"
        instance.save()
        return instance


class FriendRequestRejectSerializer(serializers.ModelSerializer):
    class Meta:
        model = FriendRequest
        fields = ['id', 'status', 'created_at']
        read_only_fields = ['id', 'status', 'created_at']

    def update(self, instance, validated_data):
        accepter = self.context['accepter']

        # receiver must match logged-in user
        if instance.receiver != accepter:
            raise ValidationError("You are not allowed to accept this request")

        if instance.status == "accepted":
            raise ValidationError("Already accepted")

        instance.status = "rejected"
        instance.save()
        return instance
