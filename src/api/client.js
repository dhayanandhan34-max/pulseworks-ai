import axios from "axios";

// Task 6: Axios instance pointing at a public mock REST API.
export const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 8000,
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    err.friendlyMessage = err.code === "ECONNABORTED"
      ? "The server took too long to answer."
      : err.response
      ? `The server replied with an error (${err.response.status}).`
      : "Can't reach the server. Check your internet connection.";
    return Promise.reject(err);
  }
);

export const getUsers = () => api.get("/users").then((r) => r.data);
export const getTodos = () => api.get("/todos", { params: { _limit: 15 } }).then((r) => r.data);
export const pingApi = () => api.get("/users/1");
