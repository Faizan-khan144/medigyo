import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Check, Copy, ScanLine, TriangleAlert } from "lucide-react";
import { useI18n } from "../lib/i18n";
import { Reveal, useCountUp, useSectionProgress } from "./Reveal";

const ROWS = [
  { icon: BadgeCheck, titleKey: "anatomy_1_title", textKey: "anatomy_1_text" },
  { icon: ScanLine, titleKey: "anatomy_2_title", textKey: "anatomy_2_text" },
  { icon: Copy, titleKey: "anatomy_3_title", textKey: "anatomy_3_text" },
  { icon: TriangleAlert, titleKey: "anatomy_4_title", textKey: "anatomy_4_text" },
];

export function Anatomy() {
  const { t, lang } = useI18n();
  const rtl = lang === "ur";
  const ref = useRef<HTMLDivElement>(null);
  const p = useSectionProgress(ref);
  const active = Math.min(ROWS.length - 1, Math.max(0, Math.floor(p * ROWS.length)));

  return (
    <section className="relative border-y border-ink/10 bg-white">
      <div ref={ref} className="relative mx-auto max-w-7xl px-4 lg:h-[280vh]">
        <div className="lg:sticky lg:top-0 lg:flex lg:h-dvh lg:items-center">
          <div className="grid w-full gap-12 py-20 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:py-0">
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-8 -z-10 rounded-[3rem] bg-brand/10 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-ink/15 bg-ink p-3 shadow-2xl">
                <div className="relative overflow-hidden rounded-[1.5rem] bg-paper p-5 text-ink">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-brand/25 to-transparent" />
                  <div className="relative flex items-center justify-between text-[11px] font-semibold text-ink/70">
                    <span>Medigyo</span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> on-device
                    </span>
                  </div>

                  <div className="relative mt-4 space-y-2.5">
                    <div
                      className={`rounded-xl border p-3 transition-all duration-500 ${
                        active === 0 ? "border-brand-deep/50 bg-brand/10 shadow-sm" : "border-ink/10 bg-white"
                      }`}
                    >
                      <p className="text-[11px] font-bold uppercase tracking-widest text-ink/80">Brand · strength</p>
                      <p className="mt-1 text-xl font-extrabold tracking-tight">Panadol Extra</p>
                      <p className="text-xs font-semibold text-ink/80">paracetamol 500mg · caffeine 65mg</p>
                    </div>

                    <div
                      className={`rounded-xl border p-3 transition-all duration-500 ${
                        active === 1 ? "border-brand-deep/50 bg-brand/10 shadow-sm" : "border-ink/10 bg-white"
                      }`}
                    >
                      <p className="text-[11px] font-bold uppercase tracking-widest text-ink/80">Batch · expiry</p>
                      <p className="mt-1 font-mono text-sm font-semibold">BX-2291 · 09/2026</p>
                      <p className="text-xs font-semibold text-amber-800">Expiring soon — check the pack</p>
                    </div>

                    <div
                      className={`rounded-xl border p-3 transition-all duration-500 ${
                        active === 2 ? "border-brand-deep/50 bg-brand/10 shadow-sm" : "border-ink/10 bg-white"
                      }`}
                    >
                      <p className="text-[11px] font-bold uppercase tracking-widest text-ink/80">Ingredients</p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        <span className="rounded-md bg-ink/5 px-2 py-1 text-[11px] font-semibold">paracetamol</span>
                        <span className="rounded-md bg-ink/5 px-2 py-1 text-[11px] font-semibold">caffeine</span>
                      </div>
                    </div>

                    <div
                      className={`rounded-xl border p-3 transition-all duration-500 ${
                        active === 3 ? "border-red-300 bg-red-50 shadow-sm" : "border-ink/10 bg-white"
                      }`}
                    >
                      <p className="text-[11px] font-bold uppercase tracking-widest text-red-700">Warnings</p>
                      <p className="mt-1 text-xs font-semibold text-red-800">
                        Duplicate ingredient with Calpol. Both contain paracetamol.
                      </p>
                    </div>
                  </div>

                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand to-transparent scan-sweep" />
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-deep">{t("anatomy_eyebrow")}</p>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">{t("anatomy_title")}</h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink/65" dir={rtl ? "rtl" : "ltr"}>
                {t("anatomy_sub")}
              </p>

              <div className="mt-8 space-y-2">
                {ROWS.map((row, i) => (
                  <div
                    key={row.titleKey}
                    className={`flex gap-3 rounded-2xl border p-4 transition-all duration-500 ${
                      i === active
                        ? "border-brand/40 bg-brand/[0.08]"
                        : "border-ink/10 bg-paper"
                    }`}
                  >
                    <span
                      className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl transition-colors ${
                        i === active ? "bg-brand text-ink" : "bg-ink/5 text-brand-deep"
                      }`}
                    >
                      <row.icon size={15} />
                    </span>
                    <div>
                      <p className="text-sm font-bold">{t(row.titleKey)}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-ink/65" dir={rtl ? "rtl" : "ltr"}>
                        {t(row.textKey)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const STATS = [
  { n: 90, suffix: "+", key: "stats_brands" },
  { n: 50, suffix: "", key: "stats_interactions" },
  { n: 8, suffix: "", key: "stats_profiles" },
  { n: 3, suffix: "", key: "stats_langs" },
];

function StatItem({ n, suffix, label, active }: { n: number; suffix: string; label: string; active: boolean }) {
  const value = useCountUp(n, active);
  return (
    <div className="rounded-2xl border border-ink/10 bg-paper p-5 text-center">
      <p className="text-3xl font-black tabular-nums tracking-tight text-ink sm:text-4xl">
        {value}
        <span className="text-brand">{suffix}</span>
      </p>
      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-ink/60">{label}</p>
    </div>
  );
}

export function StatsBand() {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setActive(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setActive(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="border-y border-ink/10 bg-paper py-14">
      <div ref={ref} className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {STATS.map((s) => (
            <StatItem key={s.key} n={s.n} suffix={s.suffix} label={t(s.key)} active={active} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  const { t, tx } = useI18n();
  return (
    <section className="relative overflow-hidden bg-ink py-28 text-paper">
      <div className="grid-dark pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute inset-0 grid place-items-center">
        <span className="animate-ring h-[26rem] w-[26rem] rounded-full border border-brand/20" />
        <span className="animate-ring absolute h-[38rem] w-[38rem] rounded-full border border-brand/10" style={{ animationDelay: "-2s" }} />
        <span className="absolute h-[52rem] w-[52rem] rounded-full border border-brand/5" />
      </div>
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/15 blur-[120px]" />

      <div className="relative mx-auto max-w-4xl px-4 text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-2">
            <span className="h-1.5 w-1.5 animate-dot rounded-full bg-brand" /> Get started today
          </span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 font-display text-[2.4rem] font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-[4rem]">
            {tx({ en: "Open it. Scan one pack.", ur: "کھولیں۔ ایک پتہ اسکین کریں۔", roman: "Kholain. Ek patta scan karein." })}
            <br />
            <span className="text-brand">
              {tx({ en: "See for yourself.", ur: "خود دیکھیں۔", roman: "Khud dekhein." })}
            </span>
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-paper/60 sm:text-base">{t("cta_sub")}</p>
        </Reveal>
        <Reveal delay={200}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/app/scan"
              className="shine inline-flex items-center gap-2 rounded-full bg-brand px-7 py-4 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:bg-brand-2"
            >
              <ScanLine size={17} /> {t("cta_scan")}
            </Link>
            <Link
              to="/app/medicines"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white/80 transition hover:border-white/30 hover:bg-white/5"
            >
              {t("app_medicines")} <ArrowRight size={15} />
            </Link>
          </div>
        </Reveal>
        <Reveal delay={260}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-[12px] font-medium text-paper/65">
            {[
              "Advisory only, never a prescription",
              "No account needed",
              "Data stays on your device",
              "Works offline",
            ].map((chip) => (
              <span key={chip} className="inline-flex items-center gap-1.5">
                <Check size={13} className="text-brand" /> {chip}
              </span>
            ))}
          </div>
        </Reveal>
        <p className="mt-8 text-[11px] leading-relaxed text-paper/60">
          Take advice from a doctor or pharmacist. {t("disclaimer_short")}
        </p>
      </div>
    </section>
  );
}
