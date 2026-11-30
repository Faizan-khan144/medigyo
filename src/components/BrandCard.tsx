import { AlertTriangle, Check, Copy, Info, ShieldAlert } from "lucide-react";
import type { Brand } from "../lib/types";
import { useI18n } from "../lib/i18n";
import { useStore } from "../lib/store";
import {
  brandById,
  brandIngredients,
  checkInteractions,
  expiryStatus,
  findDuplicates,
} from "../lib/matching";
import { CONDITIONS } from "../data/conditions";
import { SeverityPill } from "./ui";

export function BrandFacts({ brand }: { brand: Brand }) {
  const { t, tx } = useI18n();
  const ings = brandIngredients(brand);
  return (
    <div>
      <div className="flex flex-wrap gap-1.5">
        {ings.map((ing) => (
          <span key={ing.key} className="inline-flex items-baseline gap-1 rounded-lg bg-ink/5 px-2 py-1 text-xs font-semibold text-ink/75">
            {ing.name}
            {ing.strength && <span className="text-[11px] font-medium text-ink/70">{ing.strength}</span>}
          </span>
        ))}
      </div>
      <dl className="mt-4 space-y-3 text-sm">
        <div>
          <dt className="text-[11px] font-bold uppercase tracking-wider text-ink/70">{t("uses")}</dt>
          <dd className="mt-0.5 leading-relaxed text-ink/75" dir="auto">{tx(brand.uses)}</dd>
        </div>
        {brand.caut && (
          <div className="rounded-lg bg-amber-50 px-3 py-2 text-amber-900 ring-1 ring-amber-200">
            <dt className="text-[11px] font-bold uppercase tracking-wider text-amber-700">{t("caution")}</dt>
            <dd className="mt-0.5 text-xs leading-relaxed" dir="auto">{tx(brand.caut)}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}

export function ExpiryBanner({ value }: { value?: string }) {
  const { t } = useI18n();
  const { status } = expiryStatus(value);
  if (!value) {
    return (
      <div className="flex items-center gap-2 rounded-lg bg-ink/4 px-3 py-2 text-xs text-ink/70">
        <Info size={13} /> {t("expiry_unknown")}
      </div>
    );
  }
  if (status === "expired") {
    return (
      <div className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 ring-1 ring-red-200">
        <ShieldAlert size={14} /> {t("expired_warning")} · {value}
      </div>
    );
  }
  if (status === "soon") {
    return (
      <div className="flex items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800 ring-1 ring-amber-200">
        <AlertTriangle size={14} /> {t("expiring_soon")} · {value}
      </div>
    );
  }
  return (
    <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
      <Check size={14} /> {t("expiry_ok")} · {value}
    </div>
  );
}

export function SafetyChecks({ brandId, excludeMedId }: { brandId: string; excludeMedId?: string }) {
  const { t, tx } = useI18n();
  const store = useStore();
  const meds = store.memberMeds().filter((m) => m.id !== excludeMedId);
  const ids = [...meds.map((m) => m.brandId), brandId];
  const duplicates = findDuplicates(ids).filter((d) => d.brands.some((b) => b.id === brandId));
  const hits = checkInteractions(ids);
  const brand = brandById.get(brandId);
  const ings = brand ? brandIngredients(brand) : [];
  const member = store.activeMember;
  const flagged = member
    ? CONDITIONS.filter((c) => member.conditions.includes(c.id))
        .map((condition) => ({ condition, ings: ings.filter((i) => condition.flag.includes(i.key)) }))
        .filter((x) => x.ings.length > 0)
    : [];

  if (!duplicates.length && !hits.length && !flagged.length) {
    return (
      <div className="rounded-lg bg-emerald-50 px-3 py-2.5 text-xs text-emerald-900 ring-1 ring-emerald-200">
        <p className="font-bold">{t("no_known")}</p>
        <p className="mt-0.5 text-emerald-800/80">{t("no_known_hint")}</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {duplicates.map((d) => (
        <div key={d.ingredient} className="rounded-lg bg-red-50 px-3 py-2.5 ring-1 ring-red-200">
          <p className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-red-700">
            <Copy size={13} /> {t("duplicate_warning")} · {d.ingredient}
          </p>
          <p className="mt-0.5 text-[11px] leading-relaxed text-red-800/85" dir="auto">
            {d.brands.map((b) => b.name).join(" + ")} — {t("duplicate_hint")}
          </p>
        </div>
      ))}

      {hits.map((h) => (
        <div
          key={`${h.a.key}-${h.b.key}`}
          className={`rounded-lg px-3 py-2.5 ring-1 ${
            h.severity === "severe"
              ? "bg-red-50 ring-red-200"
              : h.severity === "moderate"
                ? "bg-orange-50 ring-orange-200"
                : "bg-amber-50 ring-amber-200"
          }`}
        >
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-ink/80">
            <AlertTriangle size={13} /> {t("interaction_warning")} · {h.a.key} + {h.b.key}
            <SeverityPill severity={h.severity} />
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-ink/70" dir="auto">
            {tx({ en: h.en, ur: h.ur, roman: h.roman })}
          </p>
        </div>
      ))}

      {flagged.map((f) => (
        <div key={f.condition.id} className="rounded-lg bg-amber-50 px-3 py-2.5 ring-1 ring-amber-200">
          <p className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
            <ShieldAlert size={13} /> {t("caution_profile")} · {tx(f.condition.label)}
          </p>
          <p className="mt-0.5 text-[11px] leading-relaxed text-amber-900/80" dir="auto">
            {tx(f.condition.note)}
          </p>
        </div>
      ))}
    </div>
  );
}
