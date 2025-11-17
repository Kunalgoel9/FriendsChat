from chats.middleware import JWTAuthMiddleware
from chats.routing import websocket_urlpatterns
import os
from django.core.asgi import get_asgi_application
from channels.routing import ProtocolTypeRouter, URLRouter

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "core.settings")

# Initialize Django ASGI application first
django_asgi_app = get_asgi_application()

# Import after Django is initialized

application = ProtocolTypeRouter({
    "http": django_asgi_app,
    "websocket": JWTAuthMiddleware(  # ✅ Use custom JWT middleware
        URLRouter(websocket_urlpatterns)
    )
})
