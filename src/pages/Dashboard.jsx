import { useMemo, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { RefreshCw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/input";
import { getTodos } from "@/api/client";
import { useFetch } from "@/api/useFetch";
import { loadTasks, clearTasks } from "@/lib/tasks";
import { cn } from "@/lib/utils";

const priorityBadge = { High: "bad", Medium: "warn", Low: "neutral" };
const filters = ["All", "Open", "Done"];

export default function Dashboard() {
  const { status, setStatus } = useOutletContext();
  const { data: todos, loading, error, reload } = useFetch(getTodos);
  const [filter, setFilter] = useState("All");
  const [mine, setMine] = useState(loadTasks);

  const shown = useMemo(() => (todos ?? []).filter((t) => filter === "All" || (filter === "Done" ? t.completed : !t.completed)), [todos, filter]);
  const doneCount = todos?.filter((t) => t.completed).length ?? 0;

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-forest">Dashboard</h1>
          <p className="mt-1 text-ink/70">{todos ? `${doneCount} of ${todos.length} team tasks done.` : "Loading your team's tasks…"}</p>
        </div>
        <div className="flex items-center gap-3">
          <label className="text-sm text-ink/70" htmlFor="preview">Preview banner</label>
          <Select id="preview" className="h-9 w-40" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="operational">Operational</option><option value="degraded">Degraded</option>
            <option value="maintenance">Maintenance</option><option value="outage">Outage</option>
          </Select>
          <Button asChild variant="accent"><Link to="/app/tasks/new">New task</Link></Button>
        </div>
      </div>

      {/* Tasks created through the form */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl font-bold">Tasks you created</h2>
          {mine.length > 0 && <Button size="sm" variant="ghost" onClick={() => { clearTasks(); setMine([]); }}><Trash2 size={14} /> Clear</Button>}
        </div>
        {mine.length === 0 ? (
          <Card className="border-dashed p-6 text-sm text-ink/65">Nothing here yet. <Link to="/app/tasks/new" className="font-semibold text-forest underline underline-offset-4">Create your first task</Link> and it will appear here.</Card>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {mine.map((t) => (
              <li key={t.id}><Card className="space-y-2 p-4">
                <div className="flex items-start justify-between gap-2"><h3 className="font-display text-lg font-bold">{t.title}</h3><Badge variant={priorityBadge[t.priority]}>{t.priority}</Badge></div>
                <p className="text-sm text-ink/70">{t.description}</p>
                <p className="text-xs text-ink/55">{t.assignee} · due {t.dueDate} · {t.status}</p>
              </Card></li>
            ))}
          </ul>
        )}
      </section>

      {/* Task 6: data from the mock API */}
      <section>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Team tasks <span className="text-sm font-normal text-ink/50">from the mock API</span></h2>
          <div className="flex gap-1" role="group" aria-label="Filter tasks">
            {filters.map((f) => (
              <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
                className={cn("rounded-full px-3 py-1 text-sm font-medium", filter === f ? "bg-forest text-paper" : "bg-white text-ink/70 ring-1 ring-line hover:bg-forest-tint")}>{f}</button>
            ))}
          </div>
        </div>

        {loading && (
          <ul className="space-y-2" aria-busy="true">{Array.from({ length: 5 }).map((_, i) => <li key={i} className="h-12 animate-pulse rounded-lg bg-ink/10" />)}</ul>
        )}
        {error && (
          <Card className="flex flex-wrap items-center justify-between gap-3 border-danger/40 p-5">
            <p className="text-sm text-danger">{error}</p>
            <Button size="sm" variant="outline" onClick={reload}><RefreshCw size={14} /> Try again</Button>
          </Card>
        )}
        {!loading && !error && (
          shown.length === 0 ? <p className="text-sm text-ink/60">No tasks match this filter.</p> : (
            <Card className="divide-y divide-line">
              {shown.map((t) => (
                <div key={t.id} className="flex items-center justify-between gap-3 px-4 py-3">
                  <p className={cn("text-sm", t.completed && "text-ink/50 line-through")}>{t.title}</p>
                  <Badge variant={t.completed ? "good" : "warn"}>{t.completed ? "Done" : "Open"}</Badge>
                </div>
              ))}
            </Card>
          )
        )}
      </section>
    </div>
  );
}
