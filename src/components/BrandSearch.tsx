import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Brand } from "../lib/types";
import { brandIngredients, searchBrands } from "../lib/matching";
import { useI18n } from "../lib/i18n";

export function BrandSearch({
  onPick,
  placeholder,
  autoFocus = false,
}: {
  onPick: (brand: Brand) => void;
  placeholder?: string;
  autoFocus?: boolean;
}) {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchBrands(query, 7), [query]);

  return (
    <div>
      <div className="relative">
        <Search size={16} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-ink/70" />
        <input
          value={query}
          autoFocus={autoFocus}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder ?? t("search_placeholder")}
          className="w-full rounded-xl border border-ink/10 bg-white py-2.5 pe-3 ps-9 text-sm outline-none transition placeholder:text-ink/70 focus:border-brand/50 focus:ring-2 focus:ring-brand/15"
        />
      </div>

      {query.trim().length > 0 && (
        <div className="mt-2 overflow-hidden rounded-xl border border-ink/10 bg-white">
          {results.length === 0 ? (
            <p className="px-3 py-3 text-xs text-ink/70">{t("no_results")}</p>
          ) : (
            results.map((brand) => (
              <button
                key={brand.id}
                onClick={() => {
                  onPick(brand);
                  setQuery("");
                }}
                className="flex w-full items-center justify-between gap-3 border-b border-ink/5 px-3 py-2.5 text-start transition last:border-0 hover:bg-brand/5"
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-ink">{brand.name}</span>
                  <span className="block truncate text-[11px] text-ink/70">
                    {brandIngredients(brand).map((i) => i.name).join(" · ")}
                  </span>
                </span>
                <span className="shrink-0 rounded-md bg-ink/5 px-1.5 py-0.5 text-[11px] font-semibold uppercase text-ink/70">
                  {brand.form}
                </span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
