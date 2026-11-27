import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

// Conditional rendering: each status gets its own colour and message.
const STATUS = {
  checking:    { label: "Checking",    dot: "bg-ink/40",      bar: "bg-ink/10 text-ink",     msg: "Checking that everything is reachable…" },
  operational: { label: "Operational", dot: "bg-butter",      bar: "bg-forest text-paper",   msg: "All systems running normally." },
  degraded:    { label: "Degraded",    dot: "bg-ink",         bar: "bg-butter text-ink",     msg: "Some features are slow right now. We're on it." },
  maintenance: { label: "Maintenance", dot: "bg-butter",      bar: "bg-ink text-paper",      msg: "Scheduled maintenance in progress. Saving may be delayed." },
  outage:      { label: "Outage",      dot: "bg-white",       bar: "bg-danger text-white",   msg: "We can't reach the server. Try again in a minute." },
};

export default function SystemBanner({ appName = "PulseWorks-AI", environment = "development", status = "operational" }) {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const s = STATUS[status] ?? STATUS.checking;
  const stamp = now.toLocaleString("en-IN", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", second: "2-digit" });

  return (
    <div role="status" className={cn("px-4 py-2 text-sm", s.bar)}>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <p className="flex items-center gap-2">
          <span className={cn("h-2.5 w-2.5 rounded-full", s.dot, status === "operational" && "beat")} />
          <strong className="font-semibold">{appName}</strong>
          <span className="opacity-85">{s.label}: {s.msg}</span>
        </p>
        <p className="flex items-center gap-3 opacity-90">
          <span className="rounded bg-black/15 px-1.5 py-0.5 text-xs font-medium">{environment}</span>
          <time dateTime={now.toISOString()} className="tabular-nums">{stamp}</time>
        </p>
      </div>
    </div>
  );
}
