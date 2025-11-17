import { create } from "zustand";
import * as friendsApi from "../api/friends";

export const useFriendStore = create((set) => ({
  users: [],
  friends: [],
  pending: [],

  loadUsers: async (search = "") => {
    const res = await friendsApi.getAllUsers(search);
    set({ users: res.data });
  },

  loadPendingReceived: async () => {
    const res = await friendsApi.getPendingReceived();
    set({ pendingReceived: res.data });
  },

  loadPendingSent: async () => {
    const res = await friendsApi.getPendingSent();
    set({ pendingSent: res.data });
  },

  loadFriends: async () => {
    const res = await friendsApi.getFriends();
    set({ friends: res.data });
  },

  loadPending: async () => {
    const res = await friendsApi.getPendingRequests();
    set({ pending: res.data });
  },
  acceptFriend: async (id) => {
    const res = await friendsApi.acceptFriendRequest(id);
  },
  sendRequest: async (userId) => {
    await friendsApi.sendFriendRequest(userId);
    await Promise.all([
      useFriendStore.getState().loadUsers(),
      useFriendStore.getState().loadPending(),
    ]);
  },
}));
