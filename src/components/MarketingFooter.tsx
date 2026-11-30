import { Link } from "react-router-dom";
import { ArrowUpRight, Star } from "lucide-react";
import { Logo } from "./ui";

const COLS = [
  {
    title: "Product",
    links: [
      { to: "/app/scan", label: "Photo scan" },
      { to: "/app/medicines", label: "Medicine list" },
      { to: "/app/interactions", label: "Interaction check" },
      { to: "/app/summary", label: "Pharmacist summary" },
      { to: "/library", label: "Medicine library" },
    ],
  },
  {
    title: "Learn",
    links: [
      { to: "/how-it-works", label: "How it works" },
      { to: "/safety", label: "Safety rules" },
      { to: "/faq", label: "Questions" },
      { to: "/about", label: "About" },
    ],
  },
  {
    title: "App",
    links: [
      { to: "/app/scan", label: "Open Medigyo" },
      { to: "/app/pharmacy", label: "Nearby pharmacies" },
      { to: "/app/settings", label: "Language & data" },
    ],
  },
];

export function MarketingFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="grid-dark pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand/20 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/60">
              Read the ingredients, not just the brand. One calm answer before the next dose.
            </p>
            <Link
              to="/app/scan"
              className="shine mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-bold text-ink transition hover:bg-brand-2"
            >
              Open the app <ArrowUpRight size={15} />
            </Link>
            <p className="mt-6 flex items-center gap-2 text-xs text-paper/50">
              <Star size={14} /> Open source · built in Pakistan
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {COLS.map((col) => (
              <div key={col.title}>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-paper/45">{col.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.to + l.label}>
                      <Link to={l.to} className="text-sm text-paper/70 transition hover:text-brand-2">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 rounded-2xl border border-paper/10 bg-paper/[0.03] p-5">
          <p className="text-xs leading-relaxed text-paper/60">
            <span className="font-bold text-paper/80">Take advice from a doctor or pharmacist.</span> Medigyo is an
            information tool. It is not a doctor or pharmacist, does not diagnose, does not give doses and cannot confirm
            whether a medicine is genuine. It never says a combination is safe.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-paper/10 pt-6 text-xs text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Medigyo. All rights reserved.</p>
          <p>Data stays on your device.</p>
        </div>
      </div>
    </footer>
  );
}
