import axiosClient from "./axiosClient";

export const login = async (username, password) => {
  const res = await axiosClient.post("/users/auth/token/", {
    username,
    password,
  });
  return res.data;
};

export const register = async (payload) => {
  const res = await axiosClient.post("/users/auth/register/", payload);
  return res.data;
};

export const getMe = async () => {
  const res = await axiosClient.get("/users/me/");
  return res.data;
};
