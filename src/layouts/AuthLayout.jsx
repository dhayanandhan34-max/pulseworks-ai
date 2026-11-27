import Logo from "@/components/Logo";
import art from "@/assets/auth.svg";

// Shared split layout for Login and Register so both pages look like one system.
export default function AuthLayout({ heading, children }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.1fr]">
      <aside className="hidden flex-col justify-between bg-forest p-10 text-paper lg:flex">
        <Logo light />
        <div>
          <img src={art} alt="Three teammates' tasks connected by a pulse line" className="mx-auto mb-8 w-full max-w-sm" />
          <p className="max-w-sm font-display text-3xl font-bold leading-tight">{heading}</p>
        </div>
        <p className="text-sm text-paper/60">PulseWorks-AI</p>
      </aside>
      <main className="flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <div className="mb-6 lg:hidden"><Logo /></div>
          {children}
        </div>
      </main>
    </div>
  );
}
