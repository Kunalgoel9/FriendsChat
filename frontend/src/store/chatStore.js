import { create } from "zustand";
import axiosClient from "../api/axiosClient";

export const useChatStore = create((set, get) => ({
  chats: [],
  activeChatId: null,

  createChat: async (title = "New chat") => {
    const res = await axiosClient.post("/chats/", { title });
    const chat = res.data;
    set((s) => ({ chats: [chat, ...s.chats], activeChatId: chat.id }));
  },
  loadChats: async () => {
    const res = await axiosClient.get("/chats/");
    set({ chats: res.data });
  },
  setActiveChat: (id) => set({ activeChatId: id }),

  sendMessage: async (chatId, text) => {
    // fallback REST sending (optional)
    const res = await axiosClient.post(`/chats/${chatId}/messages/send/`, {
      content: text,
    });
    const message = res.data;

    set((s) => ({
      chats: s.chats.map((c) =>
        c.id === chatId ? { ...c, messages: [...c.messages, message] } : c
      ),
    }));

    return message;
  },

  addMessage: (chatId, message) => {
    set((state) => ({
      chats: state.chats.map((c) =>
        c.unique_id === chatId
          ? { ...c, messages: [...(c.messages || []), message] }
          : c
      ),
    }));
  },

  loadMessages: async (chatId) => {
    const res = await axiosClient.get(`/chats/${chatId}/messages/`);
    const messages = res.data;
    set((s) => ({
      chats: s.chats.map((c) =>
        c.unique_id === chatId ? { ...c, messages } : c
      ),
    }));
  },
}));
