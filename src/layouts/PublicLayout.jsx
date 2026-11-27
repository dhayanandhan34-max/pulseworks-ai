import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/#features", label: "Features" },
  { to: "/#why", label: "Why teams switch" },
];

export default function PublicLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-line bg-paper/95 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Logo />
          <ul className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <li key={l.label}><Link to={l.to} className="text-sm font-medium text-ink/75 hover:text-forest">{l.label}</Link></li>
            ))}
            <li><Link to="/app" className="text-sm font-medium text-ink/75 hover:text-forest">Dashboard</Link></li>
          </ul>
          <div className="hidden items-center gap-2 md:flex">
            <Button asChild variant="ghost"><Link to="/login">Log in</Link></Button>
            <Button asChild><Link to="/register">Register</Link></Button>
          </div>
          <button className="rounded p-2 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </nav>
        {open && (
          <div className="space-y-3 border-t border-line px-4 py-4 md:hidden">
            {links.map((l) => <Link key={l.label} to={l.to} onClick={() => setOpen(false)} className="block py-1 font-medium">{l.label}</Link>)}
            <Link to="/app" onClick={() => setOpen(false)} className="block py-1 font-medium">Dashboard</Link>
            <div className="flex gap-2 pt-2">
              <Button asChild variant="outline" className="flex-1"><Link to="/login">Log in</Link></Button>
              <Button asChild className="flex-1"><Link to="/register">Register</Link></Button>
            </div>
          </div>
        )}
      </header>
      <main className="flex-1"><Outlet /></main>
      <footer className="border-t border-line py-8 text-sm text-ink/60">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-4">
          <span>© {new Date().getFullYear()} PulseWorks-AI</span>
          <span>Built for teams that ship on time.</span>
        </div>
      </footer>
    </div>
  );
}
