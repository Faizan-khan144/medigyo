import { Link } from "react-router-dom";
import { ClipboardList, Printer, Volume2 } from "lucide-react";
import { AdviseryLine, Button, Card, PageHead, SeverityPill } from "../components/ui";
import { useI18n } from "../lib/i18n";
import { useStore } from "../lib/store";
import { brandById, brandIngredients, checkInteractions, findDuplicates, highestSeverity } from "../lib/matching";
import { CONDITIONS } from "../data/conditions";
import { expiryStatus } from "../lib/matching";
import { speak } from "../lib/speech";

export default function Summary() {
  const { t, tx, lang } = useI18n();
  const store = useStore();
  const meds = store.memberMeds();
  const member = store.activeMember;
  const ids = meds.map((m) => m.brandId);
  const duplicates = findDuplicates(ids);
  const hits = checkInteractions(ids);

  const conditionFlags = (member?.conditions ?? []).flatMap((cid) => {
    const condition = CONDITIONS.find((c) => c.id === cid);
    if (!condition) return [];
    const flagged = meds
      .map((m) => brandById.get(m.brandId))
      .filter((b): b is NonNullable<typeof b> => Boolean(b))
      .filter((b) => brandIngredients(b).some((i) => condition.flag.includes(i.key)));
    return flagged.length ? [{ condition, brands: [...new Set(flagged.map((b) => b.name))] }] : [];
  });

  function listen() {
    const parts = [
      `${t("sum_title")}. ${t("prepared_for")} ${member?.name ?? ""}.`,
      ...meds.map((m) => {
        const b = brandById.get(m.brandId);
        return b ? `${b.name}: ${b.ing.join(", ")}` : "";
      }),
      ...duplicates.map((d) => `${t("duplicate_warning")}: ${d.ingredient}`),
      ...hits.map((h) => tx({ en: h.en, ur: h.ur, roman: h.roman })),
      t("disclaimer_short"),
    ];
    speak(parts.join(". "), lang);
  }

  return (
    <div>
      <div className="no-print">
        <PageHead icon={<ClipboardList size={19} />} title={t("sum_title")} sub={t("sum_sub")} />
      </div>

      {!member || meds.length === 0 ? (
        <Card className="grid place-items-center p-10 text-center">
          <ClipboardList size={26} className="text-brand/40" />
          <p className="mt-3 text-sm font-semibold text-ink/70">{t("member_none")}</p>
          <Link to="/app/scan" className="mt-4">
            <Button>{t("go_scan")}</Button>
          </Link>
        </Card>
      ) : (
        <>
          <div className="no-print mb-4 flex flex-wrap gap-2">
            <Button variant="dark" onClick={() => window.print()}>
              <Printer size={15} /> {t("print")}
            </Button>
            <Button variant="ghost" onClick={listen}>
              <Volume2 size={15} /> {t("listen")}
            </Button>
            <Link to="/app/interactions">
              <Button variant="outline">{t("int_title")}</Button>
            </Link>
          </div>

          <Card className="print-area p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-ink/10 pb-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand">Medigyo</p>
                <h2 className="mt-1 text-lg font-bold">{t("sum_title")}</h2>
                <p className="mt-0.5 text-xs text-ink/70">
                  {t("prepared_for")}: <span className="font-semibold text-ink/75">{member.name}</span>
                </p>
              </div>
              <div className="text-end text-xs text-ink/70">
                <p>{t("generated_on")}</p>
                <p className="font-semibold text-ink/75">{new Date().toLocaleDateString()}</p>
              </div>
            </div>

            {member.conditions.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {member.conditions.map((cid) => {
                  const c = CONDITIONS.find((x) => x.id === cid);
                  if (!c) return null;
                  return (
                    <span key={cid} className="rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200">
                      {tx(c.label)}
                    </span>
                  );
                })}
              </div>
            )}

            <div className="mt-5">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-ink/70">
                {t("app_medicines")} ({meds.length})
              </h3>
              <div className="mt-2 divide-y divide-ink/8">
                {meds.map((med, idx) => {
                  const brand = brandById.get(med.brandId);
                  if (!brand) return null;
                  const exp = expiryStatus(med.expiry);
                  return (
                    <div key={med.id} className="py-2.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-bold text-ink">
                          {idx + 1}. {brand.name}
                        </p>
                        <p className="text-[11px] capitalize text-ink/70">
                          {brand.form}
                          {med.expiry ? ` · ${t("expiry")}: ${med.expiry}` : ""}
                          {exp.status === "expired" ? ` · ${t("expiry_expired")}` : ""}
                        </p>
                      </div>
                      <p className="mt-0.5 text-xs text-ink/70">{brand.ing.join(" + ")}</p>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-ink/70">{tx(brand.uses)}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 border-t border-ink/10 pt-4">
              <div className="flex items-center justify-between">
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-ink/70">{t("warnings_found")}</h3>
                <SeverityPill severity={highestSeverity(hits)} />
              </div>

              <div className="mt-2 space-y-2">
                {duplicates.map((d) => (
                  <div key={d.ingredient} className="rounded-lg bg-red-50 px-3 py-2 ring-1 ring-red-200">
                    <p className="text-xs font-bold text-red-700">
                      {t("duplicate_warning")}: {d.ingredient}
                    </p>
                    <p className="text-[11px] text-red-800/80">{d.brands.map((b) => b.name).join(" + ")}</p>
                  </div>
                ))}

                {hits.map((h) => (
                  <div key={`${h.a.key}-${h.b.key}`} className="rounded-lg bg-orange-50 px-3 py-2 ring-1 ring-orange-200">
                    <p className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-ink/75">
                      {h.a.brands.join(", ")} + {h.b.brands.join(", ")}
                      <SeverityPill severity={h.severity} />
                    </p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-ink/65" dir="auto">
                      {tx({ en: h.en, ur: h.ur, roman: h.roman })}
                    </p>
                  </div>
                ))}

                {conditionFlags.map((f) => (
                  <div key={f.condition.id} className="rounded-lg bg-amber-50 px-3 py-2 ring-1 ring-amber-200">
                    <p className="text-xs font-bold text-amber-900">{tx(f.condition.label)}</p>
                    <p className="text-[11px] leading-relaxed text-amber-900/75">{tx(f.condition.note)}</p>
                    <p className="mt-0.5 text-[11px] font-semibold text-ink/70">{f.brands.join(", ")}</p>
                  </div>
                ))}

                {duplicates.length === 0 && hits.length === 0 && conditionFlags.length === 0 && (
                  <p className="rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-900 ring-1 ring-emerald-200">
                    {t("no_warnings")}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5 rounded-xl bg-ink/[0.04] px-4 py-3">
              <p className="text-xs font-semibold text-ink/75">“{t("show_pharmacist")}”</p>
              <p className="mt-2 border-t border-ink/10 pt-2 text-[11px] leading-relaxed text-ink/70">
                {t("footer_disclaimer")}
              </p>
            </div>
          </Card>
        </>
      )}

      <div className="no-print">
        <AdviseryLine />
      </div>
    </div>
  );
}
