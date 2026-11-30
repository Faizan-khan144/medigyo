import { Link } from "react-router-dom";
import { ArrowRight, Check, Globe2, ShieldCheck, Smartphone } from "lucide-react";
import { MarketingShell } from "../components/MarketingShell";
import { Reveal } from "../components/Reveal";

const PRINCIPLES = [
  {
    title: "Read the ingredient, not the brand",
    text: "Two strips can share an ingredient and a different name. The ingredient is the fact; the brand is the wrapper.",
  },
  {
    title: "Explain, do not decide",
    text: "Medigyo gives you the information a pharmacist would glance at, then sends you to the pharmacist for the decision.",
  },
  {
    title: "Keep it local",
    text: "Medicine lists are sensitive. There is no account, no cloud copy and no tracking of what you scan.",
  },
  {
    title: "Say “I don’t know”",
    text: "A missing medicine is shown as missing. A confident wrong answer is worse than an honest gap.",
  },
];

export default function About() {
  return (
    <MarketingShell
      eyebrow="About"
      title={
        <>
          Built for the drawer
          <br />
          <span className="accent-line font-extrabold text-brand-deep">
            every household has.
          </span>
        </>
      }
      sub="Medigyo started with a simple observation: almost every family in Pakistan has a drawer of half-used strips, and almost nobody can tell which ones repeat the same ingredient."
    >
      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <div className="space-y-5 text-sm leading-relaxed text-ink/70 sm:text-base">
          <p>
            The information exists — on the back of the box, in small print, in a language many people read slowly. The
            problem is not that people are careless. It is that the pack is hard to read at the moment it matters.
          </p>
          <p>
            So the app does one job: turn a pack into plain language, check it against the rest of the list, and hand the
            decision back to a human. No prescriptions, no doses, no claims about counterfeit medicine.
          </p>
          <p>
            It is free, it installs like an app, and it works offline. The trade-off is deliberate: a smaller, honest
            dataset beats a large, confident guess.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { icon: Smartphone, label: "Installable", value: "PWA, no store needed" },
            { icon: Globe2, label: "Languages", value: "English · اردو · Roman" },
            { icon: ShieldCheck, label: "Privacy", value: "100% on-device" },
            { icon: Check, label: "Cost", value: "Free, no ads" },
          ].map((stat, i) => (
            <Reveal key={stat.label} delay={i * 70} className="rounded-2xl border border-ink/10 bg-white p-5">
              <stat.icon size={18} className="text-brand-deep" />
              <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-ink/45">{stat.label}</p>
              <p className="mt-1 font-display text-sm font-bold">{stat.value}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-20">
        <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-brand-deep">Principles</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.title} delay={i * 70} className="card-lift rounded-[1.6rem] border border-ink/10 bg-white p-6">
              <span className="font-display text-2xl font-extrabold text-ink/15">0{i + 1}</span>
              <h3 className="mt-3 font-display text-lg font-bold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className="mt-16 flex flex-col gap-4 rounded-[1.8rem] border border-ink/10 bg-ink2 p-7 sm:flex-row sm:items-center">
        <div className="flex-1">
          <h2 className="font-display text-xl font-bold tracking-tight">Open, and open to correction.</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink/65">
            The medicine and interaction data is maintained in the repository. If something is wrong, the right fix is a
            correction with a source — not a louder warning.
          </p>
        </div>
        <Link
          to="/library"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-paper transition hover:bg-brand-deep"
        >
          Browse the library <ArrowRight size={15} />
        </Link>
      </Reveal>
    </MarketingShell>
  );
}
