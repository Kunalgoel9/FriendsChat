import json
from channels.generic.websocket import AsyncWebsocketConsumer
from channels.db import database_sync_to_async
from chats.models import ChatRoom, Message
from django.contrib.auth.models import AnonymousUser


class ChatConsumer(AsyncWebsocketConsumer):
    async def connect(self):

        self.room_id = self.scope['url_route']['kwargs']['room_id']
        self.room_group_name = f"chat_{self.room_id}"

        user = self.scope["user"]

        # if isinstance(user, AnonymousUser):
        #     print("❌ Anonymous user - closing connection")
        #     await self.close()
        #     return

        # Add socket to group
        await self.channel_layer.group_add(
            self.room_group_name,
            self.channel_name
        )

        await self.accept()

    async def disconnect(self, code):

        # Remove socket from group
        if hasattr(self, 'room_group_name'):
            await self.channel_layer.group_discard(
                self.room_group_name,
                self.channel_name
            )

    async def receive(self, text_data):

        try:
            payload = json.loads(text_data)

            content = payload.get("content", "")

            if not content:
                return

            sender = self.scope["user"]

            # Save message to DB

            message_data = await self.save_message(content, sender)

            # Broadcast message to group

            await self.channel_layer.group_send(
                self.room_group_name,
                {
                    "type": "chat_message",
                    "id": message_data['id'],
                    "content": message_data['content'],
                    "user": message_data['user'],
                    "created_at": message_data['created_at'],
                }
            )

        except json.JSONDecodeError as e:

            import traceback
            traceback.print_exc()
        except Exception as e:

            import traceback
            traceback.print_exc()

    async def chat_message(self, event):

        try:
            # Remove 'type' field before sending to client
            message_data = {
                'id': event['id'],
                'content': event['content'],
                'user': event['user'],
                'created_at': event['created_at'],
            }

            await self.send(text_data=json.dumps(message_data))

        except Exception as e:

            import traceback
            traceback.print_exc()

    @database_sync_to_async
    def save_message(self, content, user):
        """Save message to database and return serialized data"""

        try:
            # Get chat room

            chat_room = ChatRoom.objects.get(unique_id=self.room_id)

            # Create message

            msg = Message.objects.create(
                chat_room=chat_room,
                user=user,
                content=content
            )

            # Serialize data manually

            # Try to get user fields safely
            user_data = {
                'id': user.id,
                'username': user.username,
            }

            # Add unique_id if it exists
            if hasattr(user, 'unique_id'):
                user_data['unique_id'] = str(user.unique_id)
                print(f"  [DB] User unique_id: {user.unique_id}")

            result = {
                'id': msg.id,
                'content': msg.content,
                'user': user_data,
                'created_at': msg.created_at.isoformat(),
            }

            return result

        except ChatRoom.DoesNotExist:

            raise
        except Exception as e:
            print(f"  [DB] ❌ Exception: {str(e)}")
            print(f"  [DB] Exception type: {type(e)}")
            import traceback
            traceback.print_exc()
            raise
