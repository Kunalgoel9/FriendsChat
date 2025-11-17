import { Navigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { useEffect, useState } from "react";
import { setToken } from "@/utils/localStorage";
import { jwtDecode } from "jwt-decode";
export default function ProtectedRoute({ children }) {
  const token = useAuthStore((s) => s.token);
  const refreshTokenStored = useAuthStore((s) => s.refreshToken);
  console.log("refreshTokenStored", refreshTokenStored);

  //check if token is expired or not then refresh

  const [isAuthorized, setIsAuthorized] = useState(null);
  console.log("isAuthorized", isAuthorized);

  useEffect(() => {
    auth().catch((error) => setIsAuthorized(false));
  }, []);
  const refreshToken = async () => {
    const refreshToken = refreshTokenStored;
    try {
      const res = await api.post("/users/auth/token/refresh/", {
        refresh: refreshToken,
      });
      if (res.status == 200) {
        setToken(res.data.access);
        setIsAuthorized(true);
      } else {
        setIsAuthorized(false);
      }
    } catch (error) {
      console.log(error);
      setIsAuthorized(false);
    }
  };
  const auth = async () => {
    const decoded = jwtDecode(token);
    const tokenExpiration = decoded.exp;
    const now = Date.now() / 1000;
    if (tokenExpiration < now) {
      await refreshToken();
    } else {
      setIsAuthorized(true);
    }
  };

  if (isAuthorized == null) {
    return <div>Loading...</div>;
  }
  return isAuthorized ? children : <Navigate to="/login" />;
}
