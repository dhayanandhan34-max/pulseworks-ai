import { Link } from "react-router-dom";

export default function Logo({ to = "/", light = false }) {
  return (
    <Link to={to} className="flex items-center gap-2.5">
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill={light ? "#f1c84b" : "#12372a"} />
        <path d="M4 17h6l3-8 5 15 3-7h7" fill="none" stroke={light ? "#12372a" : "#f1c84b"} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className={`font-display text-xl font-extrabold ${light ? "text-paper" : "text-forest"}`}>PulseWorks-AI</span>
    </Link>
  );
}
