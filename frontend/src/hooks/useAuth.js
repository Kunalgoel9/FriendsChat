import { useEffect } from "react";
import { useAuthStore } from "../store/authStore";
import * as authApi from "../api/auth";

export default function useAuth() {
  const token = useAuthStore((s) => s.token);
  const setUser = useAuthStore((s) => s.setUser);

  useEffect(() => {
    if (!token) return;

    let mounted = true;
    (async () => {
      try {
        const data = await authApi.getMe();
        if (mounted) setUser(data.user || data);
      } catch (err) {}
    })();

    return () => (mounted = false);
  }, [token]);
}
