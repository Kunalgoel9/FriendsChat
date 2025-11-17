import axiosClient from "./axiosClient";

export const getAllUsers = (search = "") =>
  axiosClient.get(`/users/?search=${search}`);
export const getPendingSent = () => axiosClient.get("/users/friends/pending/");
export const getPendingReceived = () =>
  axiosClient.get("/users/friends/received/");
export const sendFriendRequest = (userId) =>
  axiosClient.post(`/users/friends/send/${userId}/`);
export const acceptFriendRequest = (id) =>
  axiosClient.put(`/users/friends/accept/${id}/`);
export const rejectFriendRequest = (id) =>
  axiosClient.put(`/users/friends/reject/${id}/`);
export const getPendingRequests = () =>
  axiosClient.get("/users/friends/pending/");
export const getFriends = () => axiosClient.get("/users/friends/list/");
