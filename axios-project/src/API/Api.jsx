import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export const getpost = () => {
  return api.get("/users");
};

export const deletepost = (id) => {
  return api.delete(`/users/${id}`);
};

export const addpost = (data) => {
  return api.post("/users", data);
};

export const updatepost = (id, data) => {
  return api.put(`/users/${id}`, data);
};

export default api;
