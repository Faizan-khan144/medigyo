import { Link } from "react-router-dom";
import { AlertTriangle, ArrowRight, Copy, ShieldAlert, TriangleAlert, Volume2 } from "lucide-react";
import { AdviseryLine, Button, Card, PageHead, SeverityPill } from "../components/ui";
import { useI18n } from "../lib/i18n";
import { useStore } from "../lib/store";
import { brandById, checkInteractions, findDuplicates, highestSeverity } from "../lib/matching";
import { CONDITIONS } from "../data/conditions";
import { brandIngredients } from "../lib/matching";
import { speak } from "../lib/speech";

export default function Interactions() {
  const { t, tx, lang } = useI18n();
  const store = useStore();
  const meds = store.memberMeds();
  const ids = meds.map((m) => m.brandId);
  const duplicates = findDuplicates(ids);
  const hits = checkInteractions(ids);
  const member = store.activeMember;

  const profileFlags = (member?.conditions ?? []).flatMap((cid) => {
    const condition = CONDITIONS.find((c) => c.id === cid);
    if (!condition) return [];
    const badBrands = meds
      .map((m) => brandById.get(m.brandId))
      .filter((b): b is NonNullable<typeof b> => Boolean(b))
      .filter((b) => brandIngredients(b).some((i) => condition.flag.includes(i.key)))
      .map((b) => b.name);
    return badBrands.length ? [{ condition, brands: [...new Set(badBrands)] }] : [];
  });

  function listenAll() {
    const parts: string[] = [];
    if (duplicates.length) {
      parts.push(
        duplicates
          .map((d) => `${t("duplicate_warning")}: ${d.ingredient} — ${d.brands.map((b) => b.name).join(", ")}`)
          .join(". "),
      );
    }
    hits.forEach((h) => parts.push(tx({ en: h.en, ur: h.ur, roman: h.roman })));
    parts.push(t("no_known_hint"));
    speak(parts.join(". "), lang);
  }

  return (
    <div>
      <PageHead icon={<TriangleAlert size={19} />} title={t("int_title")} sub={t("int_sub")} />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-ink/70">
          {member?.name} · {meds.length} {tx({ en: "medicines", ur: "دوائیں", roman: "dawaiyan" })}
        </p>
        {meds.length > 1 && (
          <Button variant="ghost" onClick={listenAll}>
            <Volume2 size={14} /> {t("listen")}
          </Button>
        )}
      </div>

      {meds.length < 2 ? (
        <Card className="grid place-items-center p-10 text-center">
          <TriangleAlert size={26} className="text-brand/40" />
          <p className="mt-3 text-sm font-semibold text-ink/70">{t("int_empty")}</p>
          <Link to="/app/scan" className="mt-4">
            <Button>{t("go_scan")} <ArrowRight size={14} /></Button>
          </Link>
        </Card>
      ) : (
        <div className="space-y-5">
          {/* duplicate ingredients */}
          <section>
            <h2 className="mb-2 flex items-center gap-2 text-sm font-bold text-ink/75">
              <Copy size={15} /> {t("duplicate_block")}
            </h2>
            {duplicates.length === 0 ? (
              <Card className="px-4 py-3 text-xs text-ink/70">{t("none_found")}</Card>
            ) : (
              <div className="space-y-2">
                {duplicates.map((d) => (
                  <Card key={d.ingredient} className="border-red-200 bg-red-50/50 px-4 py-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-white px-2 py-0.5 text-xs font-bold text-red-700 ring-1 ring-red-200">
                        {d.ingredient}
                      </span>
                      <span className="text-xs text-red-800/80">{d.brands.map((b) => b.name).join(" + ")}</span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-red-900/70">{t("duplicate_hint")}</p>
                  </Card>
                ))}
              </div>
            )}
          </section>

          {/* interactions */}
          <section>
            <h2 className="mb-2 flex items-center gap-2 text-sm font-bold text-ink/75">
              <AlertTriangle size={15} /> {t("interaction_warning")}
              {hits.length > 0 && <SeverityPill severity={highestSeverity(hits)} />}
            </h2>
            {hits.length === 0 ? (
              <Card className="px-4 py-3">
                <p className="text-xs font-semibold text-emerald-800">{t("int_none")}</p>
                <p className="mt-0.5 text-[11px] text-ink/70">{t("int_none_hint")}</p>
              </Card>
            ) : (
              <div className="space-y-2">
                {hits.map((h) => {
                  const aBrands = h.a.brands.join(", ");
                  const bBrands = h.b.brands.join(", ");
                  return (
                    <Card
                      key={`${h.a.key}-${h.b.key}`}
                      className={`px-4 py-3 ${
                        h.severity === "severe"
                          ? "border-red-200"
                          : h.severity === "moderate"
                            ? "border-orange-200"
                            : "border-amber-200"
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-ink/5 px-2 py-0.5 text-[11px] font-bold text-ink/70">{aBrands}</span>
                        <span className="text-[11px] font-semibold uppercase text-ink/70">{t("int_between")}</span>
                        <span className="rounded-md bg-ink/5 px-2 py-0.5 text-[11px] font-bold text-ink/70">{bBrands}</span>
                        <span className="ms-auto">
                          <SeverityPill severity={h.severity} />
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-ink/70" dir="auto">
                        {tx({ en: h.en, ur: h.ur, roman: h.roman })}
                      </p>
                      <p className="mt-1 text-[11px] text-ink/70">
                        {h.a.key} + {h.b.key}
                      </p>
                    </Card>
                  );
                })}
              </div>
            )}
          </section>

          {/* caution profiles */}
          {profileFlags.length > 0 && (
            <section>
              <h2 className="mb-2 flex items-center gap-2 text-sm font-bold text-ink/75">
                <ShieldAlert size={15} /> {t("caution_profile")}
              </h2>
              <div className="space-y-2">
                {profileFlags.map((f) => (
                  <Card key={f.condition.id} className="border-amber-200 bg-amber-50/50 px-4 py-3">
                    <p className="text-xs font-bold text-amber-900">{tx(f.condition.label)}</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-amber-900/75">{tx(f.condition.note)}</p>
                    <p className="mt-1.5 text-[11px] font-semibold text-ink/70">{f.brands.join(", ")}</p>
                  </Card>
                ))}
              </div>
            </section>
          )}

          <Link to="/app/summary" className="inline-flex items-center gap-1 text-xs font-semibold text-brand">
            {t("app_summary")} <ArrowRight size={12} />
          </Link>
        </div>
      )}

      <AdviseryLine />
    </div>
  );
}
