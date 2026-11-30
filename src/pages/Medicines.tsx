import { Link } from "react-router-dom";
import { ArrowRight, Pill, Plus, Trash2, TriangleAlert } from "lucide-react";
import { AdviseryLine, Button, Card, PageHead, SeverityPill } from "../components/ui";
import { BrandFacts, ExpiryBanner, SafetyChecks } from "../components/BrandCard";
import { useI18n } from "../lib/i18n";
import { useStore } from "../lib/store";
import { brandById, checkInteractions, findDuplicates, highestSeverity } from "../lib/matching";

export default function Medicines() {
  const { t, tx } = useI18n();
  const store = useStore();
  const meds = store.memberMeds();
  const ids = meds.map((m) => m.brandId);
  const duplicates = findDuplicates(ids);
  const hits = checkInteractions(ids);
  const level = highestSeverity(hits);

  return (
    <div>
      <PageHead icon={<Pill size={19} />} title={t("meds_title")} sub={t("meds_sub")} />

      {/* members */}
      <div className="mb-5 flex flex-wrap items-center gap-2">
        {store.members.map((m) => {
          const count = store.memberMeds(m.id).length;
          const active = m.id === store.activeMemberId;
          return (
            <button
              key={m.id}
              onClick={() => store.setActiveMember(m.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold ring-1 transition ${
                active ? "bg-ink text-white ring-ink" : "bg-white text-ink/70 ring-ink/10 hover:bg-ink/5"
              }`}
            >
              {m.name}
              <span className={`rounded-full px-1.5 text-[11px] ${active ? "bg-white/15" : "bg-ink/8"}`}>{count}</span>
            </button>
          );
        })}
        <Link
          to="/app/settings"
          className="inline-flex items-center gap-1 rounded-xl border border-dashed border-ink/20 px-3 py-2 text-xs font-semibold text-ink/70 transition hover:border-brand/40 hover:text-brand"
        >
          <Plus size={13} /> {t("add_member")}
        </Link>
      </div>

      {meds.length === 0 ? (
        <Card className="grid place-items-center p-10 text-center">
          <Pill size={26} className="text-brand/40" />
          <p className="mt-3 text-sm font-semibold text-ink/70">{t("empty_meds")}</p>
          <p className="mt-1 max-w-xs text-xs text-ink/70">{t("empty_hint")}</p>
          <Link to="/app/scan" className="mt-4">
            <Button>{t("go_scan")} <ArrowRight size={14} /></Button>
          </Link>
        </Card>
      ) : (
        <>
          {(duplicates.length > 0 || hits.length > 0) && (
            <Card className="mb-4 border-amber-200 bg-amber-50/60 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="flex items-center gap-2 text-sm font-bold text-ink/80">
                  <TriangleAlert size={16} className="text-amber-600" />
                  {duplicates.length} {t("duplicate_warning").toLowerCase()} · {hits.length} {t("interaction_warning").toLowerCase()}
                </p>
                <SeverityPill severity={level} />
              </div>
              <Link to="/app/interactions" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand">
                {t("check_all")} <ArrowRight size={12} />
              </Link>
            </Card>
          )}

          <div className="space-y-3">
            {meds.map((med) => {
              const brand = brandById.get(med.brandId);
              if (!brand) return null;
              return (
                <Card key={med.id} className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold tracking-tight">{brand.name}</h3>
                      <p className="text-[11px] capitalize text-ink/70">
                        {brand.form} · {tx({ en: "added", ur: "شامل", roman: "shamil" })}{" "}
                        {new Date(med.addedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <button
                      onClick={() => store.removeMed(med.id)}
                      className="grid h-8 w-8 place-items-center rounded-lg bg-ink/4 text-ink/70 transition hover:bg-red-50 hover:text-red-600"
                      aria-label={t("remove")}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div className="mt-3 space-y-3">
                    <BrandFacts brand={brand} />
                    <ExpiryBanner value={med.expiry} />
                    <SafetyChecks brandId={brand.id} excludeMedId={med.id} />
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <Link to="/app/scan">
              <Button variant="outline">
                <Plus size={14} /> {t("go_scan")}
              </Button>
            </Link>
            <Link to="/app/interactions">
              <Button variant="ghost">{t("check_all")}</Button>
            </Link>
          </div>
        </>
      )}

      <AdviseryLine />
    </div>
  );
}
