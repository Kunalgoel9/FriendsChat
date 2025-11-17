const TOKEN_KEY = "chat_token";
const REFRESH_KEY = "refresh";

export const setToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token);
};
export const setRefreshToken = (refreshToken) => {
  localStorage.setItem(REFRESH_KEY, refreshToken);
};
export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const getRefreshToken = () => localStorage.getItem(REFRESH_KEY);
export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY);
};
