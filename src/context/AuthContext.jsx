import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { buildBody, db, tokenStore } from "@/api/client";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [booting, setBooting] = useState(() => !!tokenStore.get()); // checking a saved login

  // When the page opens, ask the server if the saved token is still good
  useEffect(() => {
    if (!tokenStore.get()) return;
    db.get("/auth/me")
      .then((r) => setUser(r.data.user))
      .catch(() => tokenStore.clear())
      .finally(() => setBooting(false));
  }, []);

  // The API client tells us when the token has expired
  useEffect(() => {
    const out = () => setUser(null);
    window.addEventListener("pulseworks:logout", out);
    return () => window.removeEventListener("pulseworks:logout", out);
  }, []);

  const finish = ({ data }) => { tokenStore.set(data.token); setUser(data.user); };
  const login = useCallback((email, password) => db.post("/auth/login", { email, password }).then(finish), []);
  const register = useCallback((name, email, password) => db.post("/auth/register", { name, email, password }).then(finish), []);
  const logout = useCallback(() => { tokenStore.clear(); setUser(null); }, []);
  const updateProfile = useCallback(async ({ name, file, removeFile }) => {
    const { data } = await db.put("/auth/me", buildBody({ name }, file, removeFile));
    setUser(data.user);
  }, []);
  const changePassword = useCallback((currentPassword, newPassword) => db.put("/auth/password", { currentPassword, newPassword }), []);

  return (
    <AuthContext.Provider value={{ user, booting, isAdmin: user?.role === "admin", login, register, logout, updateProfile, changePassword }}>
      {children}
    </AuthContext.Provider>
  );
}
