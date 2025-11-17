import { create } from "zustand";
import {
  setToken,
  getToken,
  removeToken,
  getRefreshToken,
  setRefreshToken,
} from "../utils/localStorage";
import * as authApi from "../api/auth";

export const useAuthStore = create((set) => ({
  user: null,
  token: getToken(),
  refreshToken: getRefreshToken(),
  loading: false,
  error: null,

  setUser: (user) => set({ user }),

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const data = await authApi.login(email, password);
      const token = data.token || data.access || data.key;
      const refreshToken = data.refresh;
      setToken(token);
      setRefreshToken(refreshToken);
      set({
        token,
        user: data.user || null,
        loading: false,
        refreshToken: refreshToken,
      });
    } catch (err) {
      set({ loading: false, error: err?.message || "Login failed" });
      throw err;
    }
  },

  logout: () => {
    removeToken();
    set({ token: null, refreshToken: null, user: null });
  },
}));
