import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Search, ShieldCheck } from "lucide-react";
import { MarketingShell } from "../components/MarketingShell";
import { BRANDS } from "../data/brands";
import { useI18n } from "../lib/i18n";

const FILTERS = ["All", "OTC", "Prescription"] as const;

export default function Library() {
  const { tx, lang } = useI18n();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return BRANDS.filter((b) => {
      if (filter === "OTC" && !b.otc) return false;
      if (filter === "Prescription" && b.otc) return false;
      if (!needle) return true;
      return (
        b.name.toLowerCase().includes(needle) ||
        b.alt?.some((a) => a.toLowerCase().includes(needle)) ||
        b.ing.some((i) => i.toLowerCase().includes(needle))
      );
    });
  }, [q, filter]);

  return (
    <MarketingShell
      eyebrow="Medicine library"
      title={
        <>
          Every brand
          <br />
          <span className="accent-line font-extrabold text-brand-deep">
            Medigyo can read.
          </span>
        </>
      }
      sub="A plain index of the medicines in the dataset — what each one contains and what it is used for. If a medicine is missing, the app will say it does not know it."
    >
      <div className="sticky top-16 z-30 -mx-4 mb-8 border-y border-ink/10 bg-paper/90 px-4 py-3 backdrop-blur-xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search a brand or ingredient — paracetamol, Risek…"
              className="w-full rounded-full border border-ink/15 bg-white py-3 pl-10 pr-4 text-sm font-medium text-ink outline-none transition placeholder:text-ink/40 focus:border-brand-deep focus:ring-4 focus:ring-brand/20"
            />
          </label>
          <div className="flex gap-1.5">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-full px-4 py-2.5 text-xs font-bold transition ${
                  filter === f ? "bg-ink text-paper" : "border border-ink/15 bg-white text-ink/60 hover:text-ink"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-2 text-[11px] font-semibold text-ink/45">
          {list.length} of {BRANDS.length} medicines · always check the pack label
        </p>
      </div>

      {list.length === 0 ? (
        <div className="rounded-2xl border border-ink/10 bg-white p-10 text-center">
          <p className="font-display text-lg font-bold">No match in the dataset.</p>
          <p className="mt-2 text-sm text-ink/60">
            That does not mean the medicine is unknown to science — only that Medigyo cannot read it yet. Ask a
            pharmacist.
          </p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((brand) => (
            <article
              key={brand.id}
              className="card-lift group flex flex-col rounded-2xl border border-ink/10 bg-white p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-display text-lg font-bold leading-tight tracking-tight">{brand.name}</h2>
                <span
                  className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-bold uppercase tracking-wide ${
                    brand.otc ? "bg-brand/20 text-brand-deep" : "bg-ink/8 text-ink/55"
                  }`}
                >
                  {brand.otc ? "OTC" : "Rx"}
                </span>
              </div>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-ink/40">
                {brand.form} · {brand.ing.length} ingredient{brand.ing.length > 1 ? "s" : ""}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {brand.ing.map((ing) => (
                  <span key={ing} className="rounded-md bg-paper px-2 py-1 text-[11px] font-semibold text-ink/70">
                    {ing}
                  </span>
                ))}
              </div>

              <p className="mt-3 flex-1 text-xs leading-relaxed text-ink/60" dir={lang === "ur" ? "rtl" : "ltr"}>
                {tx(brand.uses)}
              </p>

              <Link
                to={`/app/scan?q=${encodeURIComponent(brand.name)}`}
                className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-deep opacity-0 transition group-hover:opacity-100"
              >
                Scan or add <ArrowUpRight size={13} />
              </Link>
            </article>
          ))}
        </div>
      )}

      <div className="mt-12 flex items-start gap-3 rounded-2xl border border-ink/10 bg-ink2 p-5">
        <ShieldCheck size={18} className="mt-0.5 shrink-0 text-brand-deep" />
        <p className="text-xs leading-relaxed text-ink/65">
          <span className="font-bold text-ink">Take advice from a doctor or pharmacist.</span> Ingredient lists here are
          simplified to the active ingredients that matter for duplicate and interaction checks. Strength and
          formulation can differ between packs — always read the label on the medicine in your hand.
        </p>
      </div>
    </MarketingShell>
  );
}
