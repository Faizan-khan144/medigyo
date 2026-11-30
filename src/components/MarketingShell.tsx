import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";
import { MarketingNav } from "./MarketingNav";
import { MarketingFooter } from "./MarketingFooter";
import { Reveal } from "./Reveal";

export function MarketingShell({
  eyebrow,
  title,
  sub,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-paper text-ink">
      <MarketingNav />

      <section className="relative overflow-hidden pt-32 pb-12 sm:pt-40">
        <div className="glow absolute inset-0 -z-10 opacity-60" />
        <div className="grid-bg absolute inset-0 -z-10 opacity-70" />
        <div className="animate-blob pointer-events-none absolute -right-24 top-10 -z-10 h-80 w-80 rounded-full bg-brand/30 blur-[110px]" />

        <div className="mx-auto max-w-7xl px-4">
          <Reveal>
            <nav className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-ink/45">
              <Link to="/" className="transition hover:text-brand-deep">Home</Link>
              <ChevronRight size={12} />
              <span className="text-ink/70">{eyebrow}</span>
            </nav>
            <p className="mt-8 text-xs font-bold uppercase tracking-[0.22em] text-brand-deep">{eyebrow}</p>
            <h1 className="mt-3 max-w-4xl font-display text-[2.6rem] font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-6xl">
              {title}
            </h1>
            {sub ? <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink/65">{sub}</p> : null}
          </Reveal>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 pb-24">{children}</main>

      <section className="mx-auto max-w-7xl px-4 pb-24">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-ink p-8 text-paper sm:p-12">
          <div className="grid-dark pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">Try it on one pack.</h2>
              <p className="mt-2 max-w-md text-sm text-paper/65">
                No account, no upload. Take advice from a doctor or pharmacist before changing any medicine.
              </p>
            </div>
            <Link
              to="/app/scan"
              className="shine inline-flex shrink-0 items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:bg-brand-2"
            >
              Open the app <ArrowRight size={15} />
            </Link>
          </div>
        </Reveal>
      </section>

      <MarketingFooter />
    </div>
  );
}
