import type { ReactNode } from "react";
import type { Severity } from "../lib/types";
import { useI18n } from "../lib/i18n";

export function Logo({ light = false, small = false }: { light?: boolean; small?: boolean }) {
  const size = small ? "h-7 w-7" : "h-9 w-9";
  return (
    <span className="inline-flex items-center gap-2">
      <img
        src={`${import.meta.env.BASE_URL}icon.svg`}
        alt=""
        className={`${size} rounded-xl object-contain ${light ? "ring-1 ring-white/20" : ""}`}
      />
      <span className={`font-display font-bold tracking-tight ${small ? "text-base" : "text-lg"} ${light ? "text-white" : "text-ink"}`}>
        Medigyo
      </span>
    </span>
  );
}

export function LangSwitch({ light = false }: { light?: boolean }) {
  const { lang, setLang } = useI18n();
  const items = [
    { id: "en" as const, label: "EN" },
    { id: "ur" as const, label: "اردو" },
    { id: "roman" as const, label: "UR" },
  ];
  return (
    <div
      className={`inline-flex rounded-full p-0.5 text-xs font-semibold ${
        light ? "bg-white/10 text-white/70" : "bg-ink/5 text-ink/70"
      }`}
    >
      {items.map((it) => (
        <button
          key={it.id}
          onClick={() => setLang(it.id)}
          className={`rounded-full px-2.5 py-1 transition ${
            lang === it.id
              ? light
                ? "bg-brand text-ink shadow"
                : "bg-white text-ink shadow-sm"
              : "hover:text-current"
          }`}
          aria-pressed={lang === it.id}
        >
          {it.label}
        </button>
      ))}
    </div>
  );
}

const SEV_STYLE: Record<Severity, string> = {
  mild: "bg-amber-50 text-amber-800 ring-amber-200",
  moderate: "bg-orange-50 text-orange-800 ring-orange-200",
  severe: "bg-red-50 text-red-700 ring-red-200",
};

const SEV_DARK: Record<Severity, string> = {
  mild: "bg-amber-400/15 text-amber-300 ring-amber-400/30",
  moderate: "bg-orange-400/15 text-orange-300 ring-orange-400/30",
  severe: "bg-red-400/15 text-red-300 ring-red-400/30",
};

export function SeverityPill({
  severity,
  light = false,
  label,
}: {
  severity: Severity | "none";
  light?: boolean;
  label?: string;
}) {
  const { t } = useI18n();
  if (severity === "none") {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${
          light ? "bg-brand/15 text-brand-2 ring-brand/30" : "bg-emerald-50 text-emerald-800 ring-emerald-200"
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-current" /> {label ?? t("none_found")}
      </span>
    );
  }
  const text = label ?? t(severity);
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${
        light ? SEV_DARK[severity] : SEV_STYLE[severity]
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" /> {text}
    </span>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-ink/8 bg-white card-shadow ${className}`}>{children}</div>
  );
}

export function Button({
  children,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
  disabled,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "dark" | "danger" | "outline";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const styles = {
    primary: "bg-brand text-white hover:bg-brand/90 shadow-sm",
    dark: "bg-ink text-white hover:bg-ink2",
    ghost: "bg-ink/5 text-ink hover:bg-ink/10",
    outline: "border border-ink/15 text-ink hover:bg-ink/5",
    danger: "bg-red-600 text-white hover:bg-red-700",
  }[variant];
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${styles} ${className}`}
    >
      {children}
    </button>
  );
}

export function PageHead({ title, sub, icon }: { title: string; sub?: string; icon?: ReactNode }) {
  return (
    <div className="mb-6 flex items-start gap-3">
      {icon && <div className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">{icon}</div>}
      <div>
        <h1 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{title}</h1>
        {sub && <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ink/70">{sub}</p>}
      </div>
    </div>
  );
}

export function AdviseryLine() {
  const { t } = useI18n();
  return (
    <p className="mt-8 flex items-start gap-2 rounded-xl bg-ink/4 px-4 py-3 text-xs leading-relaxed text-ink/70">
      <span className="mt-0.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
      {t("disclaimer_short")}
    </p>
  );
}
