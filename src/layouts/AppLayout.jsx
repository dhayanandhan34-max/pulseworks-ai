import { useEffect, useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { LogOut } from "lucide-react";
import Logo from "@/components/Logo";
import SystemBanner from "@/components/SystemBanner";
import { pingApi } from "@/api/client";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/app", label: "Dashboard", end: true },
  { to: "/app/tasks/new", label: "New task" },
  { to: "/app/team", label: "Team" },
];

export default function AppLayout() {
  const [status, setStatus] = useState("checking");

  // Real status: ping the mock API once when the app shell loads.
  useEffect(() => {
    pingApi().then(() => setStatus("operational")).catch(() => setStatus("outage"));
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <SystemBanner appName="PulseWorks-AI" environment={import.meta.env.MODE} status={status} />
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Logo to="/app" />
          <nav className="flex flex-wrap items-center gap-1">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end}
                className={({ isActive }) => cn("rounded-md px-3 py-1.5 text-sm font-medium", isActive ? "bg-forest text-paper" : "text-ink/70 hover:bg-ink/5")}>
                {n.label}
              </NavLink>
            ))}
            <Link to="/login" className="ml-2 flex items-center gap-1 rounded-md px-3 py-1.5 text-sm text-ink/60 hover:bg-ink/5">
              <LogOut size={15} /> Log out
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet context={{ status, setStatus }} />
      </main>
    </div>
  );
}
