import { useRef, useState } from "react";
import { Camera, Check, Copy, FileText, Languages, ScanLine, TriangleAlert } from "lucide-react";
import { useSectionProgress } from "./Reveal";

const STEPS = [
  {
    title: "Register the pack",
    text: "Name, form and strength are captured from the label. Batch and expiry are kept with it.",
    icon: Camera,
  },
  {
    title: "Read the ingredients",
    text: "The active ingredients are shown in plain words — not just the brand name on the front.",
    icon: Languages,
  },
  {
    title: "Check duplicates",
    text: "If the same ingredient is already on the person's list, the app says so before the next dose.",
    icon: Copy,
  },
  {
    title: "Grade interactions",
    text: "Every pair on the list gets a note: severe, moderate, mild — or honestly unknown.",
    icon: TriangleAlert,
  },
  {
    title: "Save the summary",
    text: "One printable page for the pharmacist. Everything stays on this device.",
    icon: FileText,
  },
];

function Panel({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0c1512]">
        <div className="absolute inset-0 grid place-items-center">
          <div className="relative h-[62%] w-[52%] rotate-[-6deg] rounded-xl border border-brand/40 bg-gradient-to-br from-[#122019] to-[#0b1310] p-4">
            <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full border-2 border-brand bg-ink" />
            <span className="absolute -right-3 -top-3 h-6 w-6 rounded-full border-2 border-brand bg-ink" />
            <span className="absolute -bottom-3 -left-3 h-6 w-6 rounded-full border-2 border-brand bg-ink" />
            <span className="absolute -bottom-3 -right-3 h-6 w-6 rounded-full border-2 border-brand bg-ink" />
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand/70">Reading label</p>
            <p className="mt-2 font-display text-lg font-bold text-white">Panadol Extra</p>
            <p className="mt-1 font-mono text-[10px] text-white/58">BX-2291 · 09/2026</p>
            <div className="mt-3 space-y-1.5">
              <span className="block h-1.5 w-3/4 rounded-full bg-white/15" />
              <span className="block h-1.5 w-1/2 rounded-full bg-white/10" />
            </div>
            <div className="scan-sweep pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-brand/40 to-transparent" />
          </div>
        </div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="aspect-[4/3] w-full rounded-2xl border border-white/10 bg-[#0c1512] p-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand/70">Ingredients found</p>
        <div className="mt-4 space-y-2">
          {["paracetamol 500mg", "caffeine 65mg"].map((i) => (
            <div key={i} className="flex items-center justify-between rounded-xl border border-brand/25 bg-brand/[0.07] px-4 py-3">
              <span className="font-mono text-sm text-white/85">{i}</span>
              <Check size={15} className="text-brand" />
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-white/58">
          Strength is shown, never recommended. Doses come from a doctor or pharmacist.
        </p>
      </div>
    );
  }

  if (index === 2) {
    return (
      <div className="aspect-[4/3] w-full rounded-2xl border border-red-400/25 bg-red-500/[0.07] p-6">
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-red-300">
          <TriangleAlert size={13} /> Duplicate ingredient
        </div>
        <p className="mt-4 font-display text-2xl font-bold text-white">Paracetamol ×2</p>
        <div className="mt-4 space-y-2">
          {[
            ["Calpol", "paracetamol 500mg"],
            ["Panadol Extra", "paracetamol 500mg"],
          ].map(([n, i]) => (
            <div key={n} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
              <span className="text-sm font-semibold text-white/80">{n}</span>
              <span className="font-mono text-[11px] text-white/58">{i}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-red-200/80">
          Taking both can double the dose. Show this to a pharmacist.
        </p>
      </div>
    );
  }

  if (index === 3) {
    return (
      <div className="aspect-[4/3] w-full rounded-2xl border border-white/10 bg-[#0c1512] p-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand/70">Pair notes</p>
        <div className="mt-4 space-y-2">
          {[
            ["Warf + Disprin", "Severe", "text-red-300 border-red-400/30 bg-red-500/10"],
            ["Glucophage + Prednisolone", "Moderate", "text-amber-300 border-amber-400/30 bg-amber-500/10"],
            ["Risek + Calpol", "Mild", "text-brand border-brand/30 bg-brand/10"],
          ].map(([pair, sev, cls]) => (
            <div key={pair} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
              <span className="text-xs font-semibold text-white/80">{pair}</span>
              <span className={`rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${cls}`}>{sev}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-white/58">Unknown pairs are labelled unknown — not safe.</p>
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full rounded-2xl border border-white/10 bg-[#0c1512] p-6">
      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand/70">Pharmacist summary</p>
      <div className="mt-4 rounded-xl bg-paper p-4 text-ink">
        <p className="font-display text-sm font-bold">Ayesha K. · 3 medicines</p>
        <div className="mt-3 space-y-1.5">
          {["Panadol Extra — paracetamol, caffeine", "Risek — omeprazole", "Warf — warfarin"].map((r) => (
            <p key={r} className="text-[11px] text-ink/70">· {r}</p>
          ))}
        </div>
        <div className="mt-3 rounded-lg bg-red-50 px-2.5 py-2 text-[10px] font-semibold text-red-700 ring-1 ring-red-200">
          Serious interaction flagged — confirm with pharmacist.
        </div>
        <p className="mt-3 text-[10px] font-semibold text-ink/50">Medigyo · advisory only</p>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-white/58">Printed or shown on screen. No account needed.</p>
    </div>
  );
}

export function WorkflowStepper() {
  const ref = useRef<HTMLDivElement>(null);
  const p = useSectionProgress(ref);
  const active = Math.min(STEPS.length - 1, Math.max(0, Math.floor(p * STEPS.length)));
  const [hover, setHover] = useState<number | null>(null);
  const shown = hover ?? active;

  return (
    <section id="workflow" className="relative bg-ink text-paper">
      <div className="grid-dark pointer-events-none absolute inset-0 opacity-50" />
      <div ref={ref} className="relative mx-auto max-w-7xl px-4 lg:h-[320vh]">
        <div className="lg:sticky lg:top-0 lg:flex lg:h-dvh lg:items-center">
          <div className="grid w-full gap-10 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:py-0">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-2">
                <span className="h-1.5 w-1.5 animate-dot rounded-full bg-brand" /> The workflow
              </span>
              <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-5xl">
                From pack to
                <br />
                <span className="text-brand">a clear answer.</span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/60">
                Five steps. No account, no upload, no guessing. Hover a step to preview it.
              </p>

              <div className="relative mt-8 space-y-1">
                <span className="absolute bottom-4 left-[13px] top-4 w-px bg-white/10" />
                <span
                  className="absolute left-[13px] top-4 w-px bg-brand transition-all duration-500"
                  style={{ height: `calc(${(active / (STEPS.length - 1)) * 100}% - 8px)` }}
                />
                {STEPS.map((s, i) => {
                  const on = shown === i;
                  return (
                    <button
                      key={s.title}
                      type="button"
                      onMouseEnter={() => setHover(i)}
                      onMouseLeave={() => setHover(null)}
                      onFocus={() => setHover(i)}
                      onBlur={() => setHover(null)}
                      className="relative flex w-full items-start gap-4 rounded-xl py-2.5 pr-3 text-left"
                    >
                      <span
                        className={`relative z-10 mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                          on
                            ? "border-brand bg-brand text-ink shadow-[0_0_0_6px_rgba(116,184,142,0.12)]"
                            : "border-white/15 bg-ink text-white/55"
                        }`}
                      >
                        <s.icon size={13} />
                      </span>
                      <span>
                        <span
                          className={`block text-sm font-bold transition-colors duration-300 ${
                            on ? "text-brand" : "text-white/58"
                          }`}
                        >
                          {s.title}
                        </span>
                        <span
                          className={`grid transition-all duration-500 ${
                            on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <span className="overflow-hidden">
                            <span className="mt-1 block max-w-sm text-xs leading-relaxed text-white/55">{s.text}</span>
                          </span>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
                  Step {String(shown + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}
                </span>
                <span className="h-px flex-1 bg-white/10">
                  <span
                    className="block h-px bg-brand transition-all duration-500"
                    style={{ width: `${((shown + 1) / STEPS.length) * 100}%` }}
                  />
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-brand/10 blur-3xl" />
              <div className="rounded-[1.8rem] border border-white/10 bg-white/[0.03] p-3 backdrop-blur">
                <Panel index={shown} />
                <div className="flex items-center justify-between px-2 pb-1 pt-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/50">
                    <ScanLine size={12} className="text-brand" /> on-device · offline
                  </span>
                  <span className="text-[11px] font-semibold text-white/50">Medigyo</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
