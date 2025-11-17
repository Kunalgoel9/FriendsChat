import { useEffect, useRef } from "react";
import { useChatStore } from "../../store/chatStore";
import ChatInput from "./ChatInput";
import useChatSocket from "@/hooks/useChatSocket";
import { useAuthStore } from "@/store/authStore";

export default function ChatWindow() {
  const activeChatId = useChatStore((s) => s.activeChatId);
  const chats = useChatStore((s) => s.chats);
  const loadMessages = useChatStore((s) => s.loadMessages);
  const loadChats = useChatStore((s) => s.loadChats);
  const chat = chats.find((c) => c.unique_id === activeChatId);
  const user = useAuthStore((s) => s.user);
  console.log(user);
  const { sendWSMessage } = useChatSocket(activeChatId);

  useEffect(() => {
    if (activeChatId) loadMessages(activeChatId);
  }, [activeChatId]);

  const bottomRef = useRef(null);
  useEffect(() => {
    loadChats();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat?.messages]);
  console.log("activeChatId", activeChatId);
  if (!activeChatId)
    return (
      <div className="p-8 text-center text-slate-500">
        Select a chat to begin
      </div>
    );
  console.log("chat?.messages?", chat);
  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-auto p-6">
        {chat?.messages?.map((m) => (
          <div
            key={m.id}
            className={`mb-3 ${
              m.user.unique_id === user.unique_id ? "text-right" : ""
            }`}
          >
            <span
              className={`inline-block p-2 ${
                m.user.unique_id === user.unique_id
                  ? "bg-white text-black"
                  : "bg-blue-95"
              } shadow rounded`}
            >
              {m.content}
            </span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="p-4 border-t bg-white">
        <ChatInput chatId={activeChatId} sendWSMessage={sendWSMessage} />
      </div>
    </div>
  );
}
