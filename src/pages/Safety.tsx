import { Link } from "react-router-dom";
import { AlertTriangle, ArrowRight, Check, ShieldCheck, X } from "lucide-react";
import { MarketingShell } from "../components/MarketingShell";
import { Reveal } from "../components/Reveal";

const DOES = [
  "Reads brand, strength, batch and expiry from the pack on your device.",
  "Shows every ingredient in plain words, in your language.",
  "Flags a duplicate ingredient across the person's list.",
  "Gives a graded note for each known interaction pair.",
  "Produces a one-page summary you can show a pharmacist.",
  "Stores everything locally, with a one-tap delete.",
];

const DOES_NOT = [
  "It never says a combination is safe.",
  "It never gives a dose, frequency or strength to take.",
  "It does not diagnose a condition or replace an examination.",
  "It cannot confirm whether a medicine is genuine or counterfeit.",
  "It does not cover every medicine in the market.",
  "It does not send your list to a server or a third party.",
];

export default function Safety() {
  return (
    <MarketingShell
      eyebrow="Safety rules"
      title={
        <>
          The line Medigyo
          <br />
          <span className="accent-line font-extrabold text-brand-deep">
            will not cross.
          </span>
        </>
      }
      sub="These are hard rules in the product, not marketing copy. If a feature would break one of them, it does not ship."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <Reveal className="rounded-[1.8rem] border border-brand-deep/20 bg-brand/10 p-7">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-deep text-white">
              <Check size={18} />
            </span>
            <h2 className="font-display text-xl font-bold tracking-tight">What it does</h2>
          </div>
          <ul className="mt-6 space-y-3">
            {DOES.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink/75">
                <Check size={15} className="mt-0.5 shrink-0 text-brand-deep" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100} className="rounded-[1.8rem] border border-ink/10 bg-white p-7">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-paper">
              <X size={18} />
            </span>
            <h2 className="font-display text-xl font-bold tracking-tight">What it will never do</h2>
          </div>
          <ul className="mt-6 space-y-3">
            {DOES_NOT.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink/60">
                <X size={15} className="mt-0.5 shrink-0 text-ink/35" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="mt-20 grid gap-4 sm:grid-cols-3">
        {[
          {
            title: "Every screen ends the same way",
            text: "“Take advice from a doctor or pharmacist.” It is not a footer trick — it is the point of the product.",
          },
          {
            title: "Unknown is an answer",
            text: "If a medicine is not in the data, the app says it does not know. It never fills the gap with a guess.",
          },
          {
            title: "Your list is yours",
            text: "No account, no sync, no analytics on medicine names. Clearing the app removes the list permanently.",
          },
        ].map((card, i) => (
          <Reveal key={card.title} delay={i * 80} className="rounded-2xl border border-ink/10 bg-white p-6">
            <ShieldCheck size={18} className="text-brand-deep" />
            <h3 className="mt-4 font-display text-base font-bold tracking-tight">{card.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/60">{card.text}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16 flex flex-col gap-4 rounded-[1.8rem] border border-amber-300/60 bg-amber-50 p-7 sm:flex-row sm:items-start">
        <AlertTriangle size={20} className="mt-0.5 shrink-0 text-amber-700" />
        <div>
          <h2 className="font-display text-lg font-bold text-amber-900">If something feels wrong, stop and ask.</h2>
          <p className="mt-2 text-sm leading-relaxed text-amber-900/80">
            Severe symptoms, a suspected overdose, or a reaction after a new medicine need a real clinician, not an app.
            Contact your doctor, pharmacist or local emergency service.
          </p>
          <Link to="/faq" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-amber-900 hover:underline">
            More questions <ArrowRight size={14} />
          </Link>
        </div>
      </Reveal>
    </MarketingShell>
  );
}
