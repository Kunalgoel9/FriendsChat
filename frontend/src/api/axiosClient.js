import axios from "axios";
import { getToken } from "../utils/localStorage";

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || "http://localhost:8000/",
  withCredentials: false,
});

axiosClient.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default axiosClient;
