import { useEffect, useRef, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  ChevronDown,
  ClipboardList,
  ExternalLink,
  MapPin,
  Pill,
  ScanLine,
  Settings as SettingsIcon,
  TriangleAlert,
  UserRound,
} from "lucide-react";
import { Logo, LangSwitch } from "./ui";
import { useI18n } from "../lib/i18n";
import { useStore } from "../lib/store";

const NAV = [
  { to: "/app/scan", icon: ScanLine, key: "app_scan" },
  { to: "/app/medicines", icon: Pill, key: "app_medicines" },
  { to: "/app/interactions", icon: TriangleAlert, key: "app_interactions" },
  { to: "/app/summary", icon: ClipboardList, key: "app_summary" },
  { to: "/app/pharmacy", icon: MapPin, key: "app_pharmacy" },
];

function MemberMenu() {
  const { t } = useI18n();
  const store = useStore();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const active = store.activeMember;

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2.5 rounded-full border border-ink/10 bg-white py-1.5 pl-1.5 pr-3 text-left transition hover:border-ink/20"
      >
        <span className="grid h-7 w-7 place-items-center rounded-full bg-brand/25 text-[11px] font-extrabold text-brand-deep">
          {active?.name?.slice(0, 1).toUpperCase() ?? <UserRound size={13} />}
        </span>
        <span className="hidden leading-tight sm:block">
          <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-ink/45">{t("member")}</span>
          <span className="block max-w-[9rem] truncate text-xs font-bold text-ink">{active?.name}</span>
        </span>
        <ChevronDown size={13} className={`text-ink/45 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>

      <div
        className={`absolute right-0 top-full w-60 pt-2 transition-all duration-300 ${
          open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"
        }`}
      >
        <div className="rounded-2xl border border-ink/10 bg-white p-1.5 shadow-[0_30px_70px_-30px_rgba(16,19,14,0.35)]">
          <p className="px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-ink/40">
            Switch member
          </p>
          {store.members.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                store.setActiveMember(m.id);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition ${
                m.id === store.activeMemberId ? "bg-brand/15" : "hover:bg-paper"
              }`}
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-ink/8 text-[11px] font-bold text-ink/70">
                {m.name.slice(0, 1).toUpperCase()}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-bold text-ink">{m.name}</span>
                <span className="block text-[10px] text-ink/45">
                  {store.memberMeds(m.id).length} {t("app_medicines").toLowerCase()}
                </span>
              </span>
              {m.id === store.activeMemberId ? <span className="h-1.5 w-1.5 rounded-full bg-brand-deep" /> : null}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AppShell() {
  const { t } = useI18n();
  const store = useStore();
  const navigate = useNavigate();

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <header className="no-print sticky top-0 z-30 border-b border-ink/10 bg-paper/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4">
          <button onClick={() => navigate("/")} className="shrink-0" aria-label="Medigyo home">
            <Logo />
          </button>
          <span className="hidden h-6 w-px bg-ink/10 sm:block" />
          <p className="hidden text-xs font-semibold text-ink/50 sm:block">
            {t("app_scan")} · {store.activeMember?.name}
          </p>

          <div className="ml-auto flex items-center gap-2">
            <MemberMenu />
            <div className="hidden sm:block">
              <LangSwitch />
            </div>
            <button
              onClick={() => navigate("/app/settings")}
              className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-white text-ink/60 transition hover:border-ink/20 hover:text-ink"
              aria-label={t("app_settings")}
            >
              <SettingsIcon size={16} />
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl">
        <aside className="no-print sticky top-16 hidden h-[calc(100dvh-4rem)] w-60 shrink-0 flex-col px-4 py-6 md:flex">
          <p className="px-3 text-[9px] font-bold uppercase tracking-[0.22em] text-ink/40">Workspace</p>
          <nav className="mt-3 space-y-1">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold transition ${
                    isActive ? "bg-ink text-paper shadow-[0_18px_40px_-24px_rgba(16,19,14,0.6)]" : "text-ink/65 hover:bg-white hover:text-ink"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`grid h-8 w-8 place-items-center rounded-xl transition ${
                        isActive ? "bg-white/10 text-brand" : "bg-white text-ink/50 group-hover:text-brand-deep"
                      }`}
                    >
                      <item.icon size={15} />
                    </span>
                    {t(item.key)}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="mt-auto overflow-hidden rounded-2xl border border-brand-deep/15 bg-gradient-to-br from-brand/25 via-brand/10 to-brand-2/25 p-4">
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-brand-deep/80">Now viewing</p>
            <p className="mt-1.5 truncate font-display text-sm font-bold">{store.activeMember?.name}</p>
            <p className="mt-0.5 text-[11px] font-medium text-ink/55">
              {store.memberMeds().length} {t("app_medicines").toLowerCase()}
              {store.activeMember?.conditions.length
                ? ` · ${store.activeMember.conditions.length} ${t("conditions").toLowerCase()}`
                : ""}
            </p>
            <button
              onClick={() => navigate("/")}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1.5 text-[11px] font-bold text-brand-deep transition hover:bg-white"
            >
              <ExternalLink size={11} /> {t("back_home")}
            </button>
          </div>

          <p className="mt-4 px-3 text-[10px] leading-relaxed text-ink/40">
            Advisory only. Take advice from a doctor or pharmacist.
          </p>
        </aside>

        <main className="min-w-0 flex-1 px-4 pb-28 pt-6 md:px-8 md:pb-12">
          <Outlet />
        </main>
      </div>

      <nav className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-ink/10 bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
        <div className="mx-auto flex max-w-md items-stretch justify-between">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-1 flex-col items-center gap-1 py-2 text-[10px] font-semibold ${
                  isActive ? "text-brand-deep" : "text-ink/55"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className={`grid h-8 w-8 place-items-center rounded-xl ${isActive ? "bg-brand/20" : ""}`}>
                    <item.icon size={17} />
                  </span>
                  <span className="max-w-full truncate px-0.5">{t(item.key)}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
