import { useMemo, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { RefreshCw, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/input";
import { getTodos } from "@/api/client";
import { useFetch } from "@/api/useFetch";
import { useAuth } from "@/context/AuthContext";
import { useData } from "@/context/DataContext";
import { cn, todayISO } from "@/lib/utils";

const prioBadge = { High: "bad", Medium: "warn", Low: "neutral" };
const filters = ["All", "Pending", "Done"];

export default function Dashboard() {
  const { status, setStatus } = useOutletContext();
  const { tasks, employees, employeeName, resetAll, notify } = useData();
  const { user, isAdmin } = useAuth();
  const { data: todos, loading, error, reload } = useFetch(getTodos);
  const [filter, setFilter] = useState("All");

  const shown = useMemo(() => (todos ?? []).filter((t) => filter === "All" || (filter === "Done" ? t.completed : !t.completed)), [todos, filter]);
  const stats = [
    { label: "Pending tasks", value: tasks.filter((t) => t.status !== "Done").length },
    { label: "In progress", value: tasks.filter((t) => t.status === "In progress").length },
    { label: "Finished", value: tasks.filter((t) => t.status === "Done").length },
    { label: "Overdue", value: tasks.filter((t) => t.status !== "Done" && t.dueDate < todayISO()).length, warn: true },
  ];
  const upcoming = [...tasks].filter((t) => t.status !== "Done").sort((a, b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 4);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-brand">Hello, {user?.name?.split(" ")[0]}</h1>
          <p className="mt-1 text-ink/70">You have {tasks.length} tasks and {employees.length} people in your team.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-sm text-ink/70" htmlFor="preview">Test the top bar</label>
          <Select id="preview" className="h-9 w-40" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="operational">Online</option><option value="degraded">Slow</option>
            <option value="maintenance">Updating</option><option value="outage">Offline</option>
          </Select>
          <Button asChild variant="accent"><Link to="/app/tasks/new">Add task</Link></Button>
        </div>
      </div>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-4">
            <p className={cn("font-display text-4xl font-bold", s.warn && s.value > 0 ? "text-danger" : "text-brand")}>{s.value}</p>
            <p className="text-sm text-ink/65">{s.label}</p>
          </Card>
        ))}
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl font-bold">Due soon</h2>
          <Link to="/app/tasks" className="text-sm font-semibold text-brand underline underline-offset-4">See all tasks</Link>
        </div>
        {upcoming.length === 0 ? (
          <Card className="border-dashed p-6 text-sm text-ink/65">No pending tasks. <Link to="/app/tasks/new" className="font-semibold text-brand underline">Add a task</Link>.</Card>
        ) : (
          <Card className="divide-y divide-line">
            {upcoming.map((t) => (
              <Link key={t.id} to={`/app/tasks/${t.id}/edit`} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 hover:bg-paper">
                <div><p className="font-semibold">{t.title}</p><p className="text-sm text-ink/60">{employeeName(t.assigneeId)} · due {t.dueDate}</p></div>
                <div className="flex gap-2"><Badge variant={prioBadge[t.priority]}>{t.priority}</Badge><Badge>{t.status}</Badge></div>
              </Link>
            ))}
          </Card>
        )}
      </section>

      <section>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Company to-do list <span className="text-sm font-normal text-ink/50">sample list from an online demo server</span></h2>
          <div className="flex gap-1" role="group" aria-label="Filter the to-do list">
            {filters.map((f) => (
              <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
                className={cn("rounded-full px-3 py-1 text-sm font-medium", filter === f ? "bg-brand text-paper" : "bg-white text-ink/70 ring-1 ring-line hover:bg-brand-tint")}>{f}</button>
            ))}
          </div>
        </div>
        {loading && <ul className="space-y-2" aria-busy="true">{Array.from({ length: 5 }).map((_, i) => <li key={i} className="h-12 animate-pulse rounded-lg bg-ink/10" />)}</ul>}
        {error && (
          <Card className="flex flex-wrap items-center justify-between gap-3 border-danger/40 p-5">
            <p className="text-sm text-danger">{error}</p>
            <Button size="sm" variant="outline" onClick={reload}><RefreshCw size={14} /> Try again</Button>
          </Card>
        )}
        {!loading && !error && (shown.length === 0 ? <p className="text-sm text-ink/60">Nothing to show for this filter.</p> : (
          <Card className="divide-y divide-line">
            {shown.map((t) => (
              <div key={t.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <p className={cn("text-sm", t.completed && "text-ink/50 line-through")}>{t.title}</p>
                <Badge variant={t.completed ? "good" : "warn"}>{t.completed ? "Done" : "Pending"}</Badge>
              </div>
            ))}
          </Card>
        ))}
      </section>

      {isAdmin && <div className="border-t border-line pt-4 text-sm text-ink/60">
        <button className="flex items-center gap-1 hover:text-brand" onClick={async () => { try { await resetAll(); notify("Sample tasks restored"); } catch (e) { notify(e.friendlyMessage); } }}><RotateCcw size={14} /> Restore the sample tasks</button>
      </div>}
    </div>
  );
}
