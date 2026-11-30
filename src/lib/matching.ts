import { BRANDS } from "../data/brands";
import { GROUPS, INTERACTIONS } from "../data/interactions";
import type { Brand, Ingredient, Severity } from "./types";

const STRENGTH_RE =
  /\s+\d[\d.]*\s*(mg|mcg|g|ml|iu|%)\s*(?:\/\s*\d[\d.]*\s*(?:ml|g))?$/i;

export function ingredientKey(entry: string): string {
  return entry.replace(STRENGTH_RE, "").trim().toLowerCase();
}

export function brandIngredients(brand: Brand): Ingredient[] {
  return brand.ing.map((entry) => ({
    key: ingredientKey(entry),
    name: prettyName(ingredientKey(entry)),
    strength: entry.slice(ingredientKey(entry).length).trim(),
  }));
}

export function prettyName(key: string): string {
  if (!key) return key;
  return key.charAt(0).toUpperCase() + key.slice(1);
}

/* ---------------- brand index + search ---------------- */

export const brandById = new Map(BRANDS.map((b) => [b.id, b]));

function normalize(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s.%/]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

type Entry = { brand: Brand; needle: string };

const ENTRIES: Entry[] = BRANDS.flatMap((brand) =>
  [brand.name, ...(brand.alt ?? [])].map((needle) => ({ brand, needle: normalize(needle) })),
);

export function searchBrands(query: string, limit = 8): Brand[] {
  const q = normalize(query);
  if (!q) return [];
  const scored = BRANDS.map((brand) => {
    const names = [brand.name, ...(brand.alt ?? [])].map(normalize);
    let best = 0;
    for (const n of names) {
      if (n === q) best = Math.max(best, 100);
      else if (n.startsWith(q)) best = Math.max(best, 80 - Math.abs(n.length - q.length));
      else if (n.includes(q)) best = Math.max(best, 60 - (n.length - q.length));
    }
    if (brand.ing.some((i) => normalize(i).includes(q))) best = Math.max(best, 40);
    return { brand, score: best };
  })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.brand);
}

export function matchText(text: string, limit = 4): { brand: Brand; score: number }[] {
  const clean = normalize(text);
  if (clean.length < 3) return [];
  const hits = new Map<string, { brand: Brand; score: number }>();

  for (const { brand, needle } of ENTRIES) {
    if (needle.length < 4) continue;
    const exact = clean.includes(needle);
    if (exact) {
      const score = Math.min(98, 55 + needle.length);
      const existing = hits.get(brand.id);
      if (!existing || existing.score < score) hits.set(brand.id, { brand, score });
    }
  }

  if (hits.size === 0) {
    const tokens = clean.split(" ").filter((t) => t.length >= 4);
    for (const token of tokens) {
      for (const { brand, needle } of ENTRIES) {
        if (needle.length < 4) continue;
        const overlap = bigramSimilarity(token, needle);
        if (overlap > 0.72) {
          const score = Math.round(overlap * 70);
          const existing = hits.get(brand.id);
          if (!existing || existing.score < score) hits.set(brand.id, { brand, score });
        }
      }
    }
  }

  return [...hits.values()].sort((a, b) => b.score - a.score).slice(0, limit);
}

function bigrams(s: string): Set<string> {
  const out = new Set<string>();
  for (let i = 0; i < s.length - 1; i++) out.add(s.slice(i, i + 2));
  return out;
}

function bigramSimilarity(a: string, b: string): number {
  const A = bigrams(a);
  const B = bigrams(b);
  if (A.size === 0 || B.size === 0) return 0;
  let shared = 0;
  A.forEach((g) => {
    if (B.has(g)) shared++;
  });
  return (2 * shared) / (A.size + B.size);
}

/* ---------------- expiry + batch parsing ---------------- */

export type ExpiryStatus = "expired" | "soon" | "ok" | "unknown";

export function parseExpiry(raw: string): string | undefined {
  const text = raw.replace(/\s+/g, " ");
  const labelled = text.match(
    /(?:exp(?:iry|ires)?|use\s*before|استعمال)[^0-9]{0,14}(\d{1,2})\s*[\/\-. ]\s*(\d{2,4})/i,
  );
  const numeric = text.match(/\b(\d{1,2})\s*[\/\-.]\s*(\d{4})\b/);
  const yearFirst = text.match(/\b(\d{4})\s*[\/\-.]\s*(\d{1,2})\b/);

  let month: number | undefined;
  let year: number | undefined;

  if (labelled) {
    month = Number(labelled[1]);
    year = Number(labelled[2]);
  } else if (numeric) {
    month = Number(numeric[1]);
    year = Number(numeric[2]);
  } else if (yearFirst) {
    year = Number(yearFirst[1]);
    month = Number(yearFirst[2]);
  }
  if (!month || !year) return undefined;
  if (year < 100) year += year > 70 ? 1900 : 2000;
  if (month < 1 || month > 12 || year < 2000 || year > 2100) return undefined;
  return `${String(month).padStart(2, "0")}/${year}`;
}

export function parseBatch(raw: string): string | undefined {
  const m = raw.match(/(?:batch|lot|b\.?\s*no\.?|bn)\s*[:#]?\s*([A-Z0-9][A-Z0-9\-/]{2,})/i);
  return m?.[1]?.toUpperCase();
}

export function expiryStatus(value?: string): { status: ExpiryStatus; monthsLeft?: number } {
  if (!value) return { status: "unknown" };
  const m = value.match(/^(\d{2})\/(\d{4})$/);
  if (!m) return { status: "unknown" };
  const month = Number(m[1]);
  const year = Number(m[2]);
  const now = new Date();
  const end = new Date(year, month, 1);
  const monthsLeft =
    (end.getFullYear() - now.getFullYear()) * 12 + (end.getMonth() - now.getMonth());
  if (monthsLeft < 0) return { status: "expired", monthsLeft };
  if (monthsLeft <= 3) return { status: "soon", monthsLeft };
  return { status: "ok", monthsLeft };
}

/* ---------------- duplicate ingredient detection ---------------- */

export type Duplicate = {
  ingredient: string;
  brands: { id: string; name: string }[];
};

export function findDuplicates(brandIds: string[]): Duplicate[] {
  const map = new Map<string, { id: string; name: string }[]>();
  for (const id of new Set(brandIds)) {
    const brand = brandById.get(id);
    if (!brand) continue;
    for (const ing of brandIngredients(brand)) {
      const list = map.get(ing.key) ?? [];
      list.push({ id: brand.id, name: brand.name });
      map.set(ing.key, list);
    }
  }
  return [...map.entries()]
    .filter(([, list]) => list.length > 1)
    .map(([ingredient, list]) => ({ ingredient, brands: list }));
}

/* ---------------- interaction engine ---------------- */

export type InteractionHit = {
  severity: Severity;
  a: { key: string; brands: string[] };
  b: { key: string; brands: string[] };
  en: string;
  ur: string;
  roman: string;
};

const SEVERITY_RANK: Record<Severity, number> = { mild: 1, moderate: 2, severe: 3 };

function expand(key: string): string[] {
  if (key.startsWith("@")) return GROUPS[key.slice(1)] ?? [];
  return [key];
}

function pairKey(a: string, b: string): string {
  return a < b ? `${a}|${b}` : `${b}|${a}`;
}

type Raw = { sev: Severity; en: string; ur: string; roman: string };

const INTERACTION_MAP: Map<string, Raw> = (() => {
  const map = new Map<string, Raw>();
  for (const entry of INTERACTIONS) {
    for (const a of expand(entry.a)) {
      for (const b of expand(entry.b)) {
        if (a === b) continue;
        const key = pairKey(a, b);
        const prev = map.get(key);
        if (!prev || SEVERITY_RANK[entry.sev] > SEVERITY_RANK[prev.sev]) {
          map.set(key, { sev: entry.sev, en: entry.en, ur: entry.ur, roman: entry.roman });
        }
      }
    }
  }
  return map;
})();

export function ingredientSources(brandIds: string[]): Map<string, string[]> {
  const map = new Map<string, string[]>();
  for (const id of new Set(brandIds)) {
    const brand = brandById.get(id);
    if (!brand) continue;
    for (const ing of brandIngredients(brand)) {
      const list = map.get(ing.key) ?? [];
      if (!list.includes(brand.name)) list.push(brand.name);
      map.set(ing.key, list);
    }
  }
  return map;
}

export function checkInteractions(brandIds: string[]): InteractionHit[] {
  const sources = ingredientSources(brandIds);
  const keys = [...sources.keys()];
  const hits: InteractionHit[] = [];
  for (let i = 0; i < keys.length; i++) {
    for (let j = i + 1; j < keys.length; j++) {
      const a = keys[i];
      const b = keys[j];
      const raw = INTERACTION_MAP.get(pairKey(a, b));
      if (!raw) continue;
      hits.push({
        severity: raw.sev,
        a: { key: a, brands: sources.get(a) ?? [] },
        b: { key: b, brands: sources.get(b) ?? [] },
        en: raw.en,
        ur: raw.ur,
        roman: raw.roman,
      });
    }
  }
  return hits.sort((x, y) => SEVERITY_RANK[y.severity] - SEVERITY_RANK[x.severity]);
}

export function highestSeverity(hits: { severity: Severity }[]): Severity | "none" {
  if (hits.length === 0) return "none";
  return hits.reduce<Severity>(
    (acc, hit) => (SEVERITY_RANK[hit.severity] > SEVERITY_RANK[acc] ? hit.severity : acc),
    "mild",
  );
}
