import { useEffect, useRef } from "react";
import { useAuthStore } from "../store/authStore";
import { useChatStore } from "../store/chatStore";

export default function useChatSocket(roomId) {
  const token = useAuthStore((s) => s.token);
  const addMessage = useChatStore((s) => s.addMessage);
  const socketRef = useRef(null);

  useEffect(() => {
    if (!roomId || !token) return;

    const wsUrl = `ws://localhost:8000/ws/chat/${roomId}/?token=${token}`;

    console.log("🔵 Connecting WebSocket:", wsUrl);

    const socket = new WebSocket(wsUrl);
    socketRef.current = socket;

    socket.onopen = () => {
      console.log("🟢 WebSocket connected:", roomId);
    };

    socket.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        console.log("📩 WS MESSAGE RECEIVED:", msg);

        addMessage(roomId, msg);
      } catch (err) {
        console.error("❌ Error parsing WS message:", err);
      }
    };

    socket.onclose = () => {
      console.log("🔴 WebSocket disconnected:", roomId);
    };

    socket.onerror = (err) => {
      console.error("❌ WebSocket error:", err);
    };

    return () => {
      console.log("🔌 Closing WebSocket for room:", roomId);
      socket.close();
    };
  }, [roomId, token]);

  const sendWSMessage = (content) => {
    if (!socketRef.current || socketRef.current.readyState !== WebSocket.OPEN) {
      console.warn("⚠️ WebSocket not ready");
      return;
    }

    const payload = JSON.stringify({ content });

    console.log("📤 WS SEND:", payload);
    socketRef.current.send(payload);
  };

  return { sendWSMessage };
}
