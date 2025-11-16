from django.db.models.signals import post_save
from django.dispatch import receiver
from .models import FriendRequest
from chats.models import ChatRoom   # import your ChatRoom
from django.db.models import Q


@receiver(post_save, sender=FriendRequest)
def create_chat_on_accept(sender, instance, created, **kwargs):
    # Only run when friend request is accepted
    if instance.status != "accepted":
        return

    user1 = instance.sender
    user2 = instance.receiver

    # Check if chat room already exists
    chat_exists = ChatRoom.objects.filter(
        Q(user1=user1, user2=user2) | Q(user1=user2, user2=user1)
    ).exists()

    if not chat_exists:
        ChatRoom.objects.create(user1=user1, user2=user2)
