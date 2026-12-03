import axios from "axios";

// Axios instance pointing at a free public demo server.
export const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 8000,
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    err.friendlyMessage = err.code === "ECONNABORTED"
      ? "The server is taking too long. Please try again."
      : err.response
      ? `Something went wrong on the server (code ${err.response.status}). Please try again.`
      : "Can't connect. Please check your internet.";
    return Promise.reject(err);
  }
);

// Login token, kept in the browser so you stay logged in after a refresh.
export const tokenStore = {
  get: () => { try { return localStorage.getItem("pulseworks_token"); } catch { return null; } },
  set: (t) => { try { localStorage.setItem("pulseworks_token", t); } catch { /* ignore */ } },
  clear: () => { try { localStorage.removeItem("pulseworks_token"); } catch { /* ignore */ } },
};

// Our own backend (Express + MongoDB Atlas). Vite forwards /api to it.
export const db = axios.create({ baseURL: "/api", timeout: 30000 });
db.interceptors.request.use((config) => {
  const token = tokenStore.get();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
db.interceptors.response.use((r) => r, (err) => {
  const isAuthForm = /^\/auth\/(login|register|password)/.test(err.config?.url || "");
  // Token is old or invalid: log out everywhere in the app
  if (err.response?.status === 401 && !isAuthForm) {
    tokenStore.clear();
    window.dispatchEvent(new Event("pulseworks:logout"));
  }
  err.friendlyMessage = err.response?.data?.message
    || (err.response ? "Something went wrong on the server. Please try again."
    : "Can't reach the server. Is it running? (npm start)");
  return Promise.reject(err);
});

// Pictures need multipart form data. Everything else is plain JSON.
export function buildBody(fields, file, removeFile) {
  if (!file && !removeFile) return fields;
  const form = new FormData();
  Object.entries(fields).forEach(([k, v]) => v !== undefined && v !== null && form.append(k, v));
  if (file) form.append("file", file);
  if (removeFile) form.append("removeFile", "true");
  return form;
}

export const getUsers = () => api.get("/users").then((r) => r.data);
// The demo server sends its to-do titles in nonsense Latin text, so we show
// clear English titles instead. The done / not done flag still comes from the server.
const PLAIN_TITLES = [
  "Send the monthly report to the manager", "Order new office stationery", "Call the client about the invoice",
  "Update the staff attendance sheet", "Book the meeting room for Monday", "Reply to customer emails",
  "Pay the electricity bill", "Back up the shared files", "Interview the new designer",
  "Check stock in the store room", "Print the training material", "Renew the software licence",
  "Clean up the shared drive", "Plan the team lunch", "Review next week's schedule",
];
export const getTodos = () =>
  api.get("/todos", { params: { _limit: 15 } }).then((r) =>
    r.data.map((t, i) => ({ ...t, title: PLAIN_TITLES[i] ?? `Office task ${i + 1}` }))
  );
export const pingApi = () => db.get("/health");
