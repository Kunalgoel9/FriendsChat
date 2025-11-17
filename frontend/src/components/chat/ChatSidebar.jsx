import { useChatStore } from "../../store/chatStore";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

import FriendList from "./FriendList";
export default function ChatSidebar() {
  const chats = useChatStore((s) => s.chats);
  const createChat = useChatStore((s) => s.createChat);
  const setActiveChat = useChatStore((s) => s.setActiveChat);
  console.log("chats", chats);
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/logout");
  };

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold">Chats</h3>
      </div>

      {chats.map((c) => (
        <div
          key={c.unique_id}
          onClick={() => setActiveChat(c.unique_id)}
          className="p-2 rounded hover:bg-slate-100 cursor-pointer"
        >
          <p>{c.other_user.username}</p>
        </div>
      ))}

      {chats.length === 0 && <p className="text-sm text-slate-500">No chats</p>}

      <FriendList />
      <Button variant="outlined" onClick={handleLogout}>
        Logout
      </Button>
    </div>
  );
}
