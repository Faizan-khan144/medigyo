export type Lang = "en" | "ur" | "roman";

export type L = { en: string; ur: string; roman: string };

export type Form =
  | "tablet"
  | "capsule"
  | "syrup"
  | "suspension"
  | "inhaler"
  | "injection"
  | "cream"
  | "drops"
  | "sachet"
  | "spray";

export type Brand = {
  id: string;
  name: string;
  alt?: string[];
  /** "ingredient key strength" e.g. "paracetamol 500mg" */
  ing: string[];
  form: Form;
  otc: boolean;
  uses: L;
  caut?: L;
};

export type Ingredient = { key: string; name: string; strength: string };

export type Severity = "mild" | "moderate" | "severe";

export type Interaction = {
  a: string;
  b: string;
  sev: Severity;
  en: string;
  ur: string;
  roman: string;
};

export type Member = {
  id: string;
  name: string;
  age?: string;
  conditions: string[];
};

export type MedRecord = {
  id: string;
  memberId: string;
  brandId: string;
  addedAt: number;
  expiry?: string;
  batch?: string;
};

export type Condition = {
  id: string;
  label: L;
  /** ingredient keys to flag */
  flag: string[];
  severity: Severity;
  note: L;
};

export type ScanResult = {
  brandId: string;
  brandName: string;
  score: number;
  expiry?: string;
  batch?: string;
  rawText: string;
};
