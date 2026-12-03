import { Link } from "react-router-dom";

export default function Logo({ to = "/", light = false }) {
  const box = light ? "#faf7f2" : "#1e3a5f";
  const ink = light ? "#1e3a5f" : "#faf7f2";
  return (
    <Link to={to} className="flex items-center gap-2.5" aria-label="PulseWorks home">
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="7" fill={box} />
        <path d="M11 25V7h6.5a5.5 5.5 0 0 1 0 11H11" fill="none" stroke={ink} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="19" y="21" width="5" height="5" rx="1" fill="#f28c28" />
      </svg>
      <span className={`font-display text-xl tracking-tight ${light ? "text-paper" : "text-brand"}`}>
        Pulse<b className="font-bold">Works</b>
      </span>
    </Link>
  );
}
