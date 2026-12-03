import { useCallback, useEffect, useState } from "react";
import Avatar from "@/components/Avatar";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/input";
import { db } from "@/api/client";
import { useAuth } from "@/context/AuthContext";
import { useData } from "@/context/DataContext";

// Admin only: see everyone who has an account and choose who is an admin.
export default function Accounts() {
  const { user: me } = useAuth();
  const { notify } = useData();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try { setUsers((await db.get("/users")).data); setError(""); }
    catch (e) { setError(e.friendlyMessage); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  const changeRole = async (u, role) => {
    try {
      const { data } = await db.put(`/users/${u.id}/role`, { role });
      setUsers((l) => l.map((x) => (x.id === u.id ? data : x)));
      notify(`${u.name} is now ${role === "admin" ? "an admin" : "a member"}`);
    } catch (e) { notify(e.friendlyMessage); }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-brand">Accounts</h1>
      <p className="mt-1 text-ink/70">Everyone who can log in. Admins can change the team and every task. Members can only change their own tasks.</p>
      {error && <p role="alert" className="mt-4 text-sm text-danger">{error}</p>}
      {loading ? <p className="mt-6 text-ink/60">Loading…</p> : (
        <Card className="mt-6 divide-y divide-line">
          {users.map((u) => (
            <div key={u.id} className="flex flex-wrap items-center gap-4 px-4 py-3">
              <Avatar name={u.name} src={u.avatarUrl} size={40} />
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{u.name} {u.id === me.id && <span className="text-sm font-normal text-ink/50">(you)</span>}</p>
                <p className="truncate text-sm text-ink/60">{u.email}</p>
              </div>
              <Select aria-label={`Role of ${u.name}`} className="h-9 w-36" value={u.role} disabled={u.id === me.id} onChange={(e) => changeRole(u, e.target.value)}>
                <option value="member">Member</option><option value="admin">Admin</option>
              </Select>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
