import { useState } from "react";

export default function ChatInput({ chatId, sendWSMessage }) {
  const [text, setText] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    sendWSMessage(text);
    setText("");
  };

  return (
    <form onSubmit={submit} className="flex gap-2">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 border rounded px-3 py-2"
        placeholder="Type a message..."
      />
      <button className="px-4 py-2 bg-blue-600 text-white rounded">Send</button>
    </form>
  );
}
