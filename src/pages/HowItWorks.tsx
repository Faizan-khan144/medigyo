import { Link } from "react-router-dom";
import { ArrowRight, Camera, Check, ClipboardList, Languages, ScanLine, ShieldCheck, Sparkles } from "lucide-react";
import { MarketingShell } from "../components/MarketingShell";
import { Reveal } from "../components/Reveal";

const STEPS = [
  {
    icon: Camera,
    title: "Scan the pack",
    text: "Point the camera at the strip or box. Medigyo reads the brand, strength, batch and expiry on the device — the photo never leaves your phone.",
    note: "Works on printed text. Blurry or shiny foil may need a second shot.",
  },
  {
    icon: ClipboardList,
    title: "Read the ingredients",
    text: "Instead of the brand name, you see what is actually inside: paracetamol 500mg, caffeine 65mg, and so on — in English, Urdu or Roman Urdu.",
    note: "No dose advice is ever given. Strength is shown, never recommended.",
  },
  {
    icon: Sparkles,
    title: "Check the whole list",
    text: "Every pair on the person's list gets a graded note: duplicate ingredient, known interaction, or a caution to raise with a pharmacist.",
    note: "It never says a combination is safe. It shows what the data knows.",
  },
  {
    icon: Languages,
    title: "Keep it for later",
    text: "Save the pack to one list per person and open the pharmacist summary when you need a second opinion. Everything stays on the device.",
    note: "One tap in settings deletes everything permanently.",
  },
];

const PRINCIPLES = [
  ["One pack, one minute", "The whole flow is built for a shop counter, not a desk."],
  ["Plain words first", "Brand names are the least useful thing on the box."],
  ["Advisory, never authority", "Every screen ends with the same line: ask a doctor or pharmacist."],
];

export default function HowItWorks() {
  return (
    <MarketingShell
      eyebrow="How it works"
      title={
        <>
          Scan one pack.
          <br />
          <span className="accent-line font-extrabold text-brand-deep">
            Understand it in a minute.
          </span>
        </>
      }
      sub="Four steps, all on your phone. Nothing is uploaded and nothing is guessed — if the app does not know a medicine, it says so."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {STEPS.map((step, i) => (
          <Reveal
            key={step.title}
            delay={i * 80}
            className="card-lift rounded-[1.8rem] border border-ink/10 bg-white p-7"
          >
            <div className="flex items-center justify-between">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand/15 text-brand-deep">
                <step.icon size={19} />
              </span>
              <span className="font-display text-3xl font-extrabold text-ink/12">0{i + 1}</span>
            </div>
            <h2 className="mt-5 font-display text-xl font-bold tracking-tight">{step.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/65">{step.text}</p>
            <p className="mt-4 rounded-xl bg-paper px-3.5 py-3 text-xs leading-relaxed text-ink/55">{step.note}</p>
          </Reveal>
        ))}
      </div>

      <div className="mt-20 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-deep">Why it is built this way</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">
            Small decisions, made calm.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink/65">
            Most medicine mistakes at home are not dramatic. They are the same ingredient bought twice, an old strip
            kept too long, or two medicines that should not meet.
          </p>
          <Link
            to="/safety"
            className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-deep hover:underline"
          >
            Read the safety rules <ArrowRight size={14} />
          </Link>
        </div>
        <div className="space-y-3">
          {PRINCIPLES.map(([title, text], i) => (
            <Reveal
              key={title}
              delay={i * 80}
              className="flex gap-3 rounded-2xl border border-ink/10 bg-white p-5"
            >
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/20 text-brand-deep">
                <Check size={13} />
              </span>
              <div>
                <p className="font-display text-sm font-bold">{title}</p>
                <p className="mt-1 text-sm text-ink/60">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className="mt-20 rounded-[1.8rem] border border-ink/10 bg-ink2 p-7">
        <div className="flex flex-wrap items-center gap-4">
          <ShieldCheck size={22} className="text-brand-deep" />
          <p className="flex-1 text-sm leading-relaxed text-ink/70">
            <span className="font-bold text-ink">Take advice from a doctor or pharmacist.</span> Medigyo explains what
            is written on the pack and what the interaction data says. It does not diagnose, prescribe or confirm that a
            medicine is genuine.
          </p>
          <Link
            to="/app/scan"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-paper transition hover:bg-brand-deep"
          >
            <ScanLine size={16} /> Try a scan
          </Link>
        </div>
      </Reveal>
    </MarketingShell>
  );
}
