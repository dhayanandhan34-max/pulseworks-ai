import { useState } from "react";
import { Link } from "react-router-dom";
import { CalendarClock, ClipboardCheck, Users, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import hero from "@/assets/hero.svg";

const features = [
  { icon: ClipboardCheck, title: "Every task has an owner", short: "Each task gets a person, a priority and a date.",
    body: "You cannot save a task until you say who will do it, how important it is and when it is due. So nothing is left to \"someone\"." },
  { icon: Users, title: "See who is busy", short: "Your team and how many tasks each person has.",
    body: "Open the team page to see everyone and how much work they have, so you can give new work to someone who is free." },
  { icon: CalendarClock, title: "Never miss a date", short: "See what is pending and what is finished.",
    body: "The dashboard shows the tasks that are due first, and marks late ones in red, so nothing is forgotten." },
  { icon: Radio, title: "Connection check", short: "A bar at the top tells you if the app is online.",
    body: "If the internet or the server has a problem, the bar at the top says so in plain words, so you know why something did not save." },
];

export default function Landing() {
  const [active, setActive] = useState(0);
  const Current = features[active];

  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
        <div>
          <h1 className="text-4xl font-bold leading-[1.05] text-brand sm:text-5xl lg:text-6xl">
            Keep your team's work in one place.
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/75">
            PulseWorks lets you give tasks to your team, set a date for each one, and see what is done and what is late.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="accent"><Link to="/register">Sign up free</Link></Button>
            <Button asChild size="lg" variant="outline"><Link to="/app">See how it looks</Link></Button>
          </div>
          <p className="mt-4 text-sm text-ink/60">Already have an account? <Link to="/login" className="font-semibold text-brand underline underline-offset-4">Log in</Link></p>
        </div>
        <div className="relative">
          <img
            src={hero}
            alt="A task board with three columns: to do, doing and done"
            className="h-[360px] w-full rounded-3xl object-cover shadow-[8px_8px_0_#f28c28] sm:h-[440px]"
          />
          <div className="absolute -bottom-5 left-4 w-64 rounded-xl bg-white p-4 shadow-lg ring-1 ring-line sm:-left-6">
            <p className="text-sm font-semibold text-brand">Website update</p>
            <p className="text-xs text-ink/60">3 of 5 tasks done · due Friday</p>
            <div className="mt-2 h-2 rounded-full bg-brand-tint"><div className="h-2 w-3/5 rounded-full bg-brand" /></div>
          </div>
        </div>
      </section>

      {/* Features: click a row to change the detail panel */}
      <section id="features" className="border-y border-line bg-white py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-bold text-brand md:text-4xl">What you can do</h2>
            <p className="mt-3 max-w-sm text-ink/70">Tap one to read more.</p>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {features.map((f, i) => (
                <li key={f.title}>
                  <button onClick={() => setActive(i)} aria-pressed={active === i}
                    className={cn("flex w-full items-start gap-4 px-2 py-4 text-left transition-colors", active === i ? "bg-brand-tint" : "hover:bg-paper")}>
                    <f.icon className="mt-0.5 shrink-0 text-brand" size={22} />
                    <span>
                      <span className="block font-display text-lg font-bold">{f.title}</span>
                      <span className="text-sm text-ink/65">{f.short}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-center rounded-2xl bg-brand p-8 text-paper md:p-10">
            <Current.icon size={40} className="text-sun" />
            <h3 className="mt-5 text-3xl font-bold">{Current.title}</h3>
            <p className="mt-3 max-w-md text-lg leading-relaxed text-paper/85">{Current.body}</p>
            <Button asChild variant="accent" className="mt-8 w-fit"><Link to="/register">Start with your team</Link></Button>
          </div>
        </div>
      </section>

      {/* Why */}
      <section id="why" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="max-w-xl text-3xl font-bold text-brand md:text-4xl">Why people like it</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          <p className="border-l-4 border-sun pl-4 leading-relaxed text-ink/80">Every task must have one person responsible. This alone stops most missed deadlines.</p>
          <p className="border-l-4 border-sun pl-4 leading-relaxed text-ink/80">If you forget something in a form, it tells you what is missing before you save.</p>
          <p className="border-l-4 border-sun pl-4 leading-relaxed text-ink/80">Works on a laptop, tablet or phone, so you can update tasks from anywhere.</p>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-sun p-8">
          <h3 className="text-2xl font-bold">Ready to organise your team's work?</h3>
          <div className="flex gap-3">
            <Button asChild><Link to="/register">Sign up</Link></Button>
            <Button asChild variant="outline"><Link to="/login">Log in</Link></Button>
          </div>
        </div>
      </section>
    </>
  );
}
