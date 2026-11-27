import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getUsers } from "@/api/client";
import { useFetch } from "@/api/useFetch";

const initials = (name) => name.split(" ").filter((p) => !p.endsWith(".")).slice(0, 2).map((p) => p[0]).join("");

export default function Team() {
  const { data, loading, error, reload } = useFetch(getUsers);
  const [q, setQ] = useState("");
  const people = (data ?? []).filter((u) => u.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-forest">Team</h1>
          <p className="mt-1 text-ink/70">Pick the right person before you assign work.</p>
        </div>
        <Input className="w-full sm:w-64" placeholder="Search by name" aria-label="Search team" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      <div className="mt-6">
        {loading && <ul aria-busy="true" className="space-y-2">{Array.from({ length: 6 }).map((_, i) => <li key={i} className="h-16 animate-pulse rounded-lg bg-ink/10" />)}</ul>}
        {error && (
          <Card className="flex flex-wrap items-center justify-between gap-3 border-danger/40 p-5">
            <p className="text-sm text-danger">{error}</p>
            <Button size="sm" variant="outline" onClick={reload}><RefreshCw size={14} /> Try again</Button>
          </Card>
        )}
        {!loading && !error && (
          people.length === 0 ? <p className="text-sm text-ink/60">Nobody matches "{q}".</p> : (
            <Card className="divide-y divide-line">
              {people.map((u) => (
                <div key={u.id} className="flex items-center gap-4 px-4 py-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-butter font-display font-bold text-ink">{initials(u.name)}</span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{u.name}</p>
                    <p className="truncate text-sm text-ink/60">{u.email}</p>
                  </div>
                  <p className="hidden text-right text-sm text-ink/65 sm:block">{u.company.name}<br /><span className="text-ink/45">{u.address.city}</span></p>
                </div>
              ))}
            </Card>
          )
        )}
      </div>
    </div>
  );
}
