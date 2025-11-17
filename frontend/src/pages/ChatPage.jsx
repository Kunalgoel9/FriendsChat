import useAuth from "../hooks/useAuth";
import ChatSidebar from "../components/chat/ChatSidebar";
import ChatWindow from "../components/chat/ChatWindow";

export default function ChatPage() {
  useAuth();

  return (
    <div className="h-screen flex">
      <aside className="w-80 border-r bg-white">
        <ChatSidebar />
      </aside>
      <main className="flex-1 bg-slate-50">
        <ChatWindow />
      </main>
    </div>
  );
}
