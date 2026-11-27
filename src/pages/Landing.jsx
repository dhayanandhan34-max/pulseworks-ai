import { useState } from "react";
import { Link } from "react-router-dom";
import { CalendarClock, ClipboardCheck, Users, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import hero from "@/assets/hero.svg";

const features = [
  { icon: ClipboardCheck, title: "Tasks that can't be vague", short: "Create tasks with an owner, a priority and a due date.",
    body: "Every task needs a title, an owner, a priority and a deadline before it can be saved. No more \"someone will pick it up\"." },
  { icon: Users, title: "Know who has room", short: "See your team and what they're carrying.",
    body: "Your team list is always a click away, so you can hand work to the person who actually has time for it." },
  { icon: CalendarClock, title: "Deadlines you can see", short: "Open and finished work, side by side.",
    body: "The dashboard splits open from done and keeps your newest tasks on top, so nothing slips past quietly." },
  { icon: Radio, title: "Live system status", short: "A status bar tells you if something's wrong.",
    body: "The bar at the top of the app checks the connection and says plainly when the service is slow or down." },
];

export default function Landing() {
  const [active, setActive] = useState(0);
  const Current = features[active];

  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
        <div>
          <h1 className="text-4xl font-extrabold leading-[1.05] text-forest sm:text-5xl lg:text-6xl">
            Know who's on what, before Monday asks.
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/75">
            PulseWorks-AI keeps your team's tasks, owners and deadlines in one place, and shows you early when work starts to slip.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="accent"><Link to="/register">Create your account</Link></Button>
            <Button asChild size="lg" variant="outline"><Link to="/app">Look around first</Link></Button>
          </div>
          <p className="mt-4 text-sm text-ink/60">Already have an account? <Link to="/login" className="font-semibold text-forest underline underline-offset-4">Log in</Link></p>
        </div>
        <img src={hero} alt="A task board with a heartbeat line running across it" className="w-full rounded-3xl shadow-[8px_8px_0_#f1c84b]" />
      </section>

      {/* Features: click a row to change the detail panel */}
      <section id="features" className="border-y border-line bg-white py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-bold text-forest md:text-4xl">What you get</h2>
            <p className="mt-3 max-w-sm text-ink/70">Pick one to see how it works.</p>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {features.map((f, i) => (
                <li key={f.title}>
                  <button onClick={() => setActive(i)} aria-pressed={active === i}
                    className={cn("flex w-full items-start gap-4 px-2 py-4 text-left transition-colors", active === i ? "bg-forest-tint" : "hover:bg-paper")}>
                    <f.icon className="mt-0.5 shrink-0 text-forest" size={22} />
                    <span>
                      <span className="block font-display text-lg font-bold">{f.title}</span>
                      <span className="text-sm text-ink/65">{f.short}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-center rounded-2xl bg-forest p-8 text-paper md:p-10">
            <Current.icon size={40} className="text-butter" />
            <h3 className="mt-5 text-3xl font-bold">{Current.title}</h3>
            <p className="mt-3 max-w-md text-lg leading-relaxed text-paper/85">{Current.body}</p>
            <Button asChild variant="accent" className="mt-8 w-fit"><Link to="/register">Try it with your team</Link></Button>
          </div>
        </div>
      </section>

      {/* Why */}
      <section id="why" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="max-w-xl text-3xl font-bold text-forest md:text-4xl">Most task tools get messy by week three.</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          <p className="border-l-4 border-butter pl-4 leading-relaxed text-ink/80">Tasks without owners are required to have one here. That one rule fixes most missed deadlines.</p>
          <p className="border-l-4 border-butter pl-4 leading-relaxed text-ink/80">Forms tell you exactly what's missing, in plain words, before anything is saved.</p>
          <p className="border-l-4 border-butter pl-4 leading-relaxed text-ink/80">It works on a laptop, a tablet or a phone, so updates happen where the work happens.</p>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-butter p-8">
          <h3 className="text-2xl font-bold">Ready to see your team's week?</h3>
          <div className="flex gap-3">
            <Button asChild><Link to="/register">Register</Link></Button>
            <Button asChild variant="outline"><Link to="/login">Log in</Link></Button>
          </div>
        </div>
      </section>
    </>
  );
}
