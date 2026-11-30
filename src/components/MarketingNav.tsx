import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  BookOpen,
  Camera,
  ChevronDown,
  ClipboardList,
  HelpCircle,
  Layers,
  Menu,
  ScanLine,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { LangSwitch, Logo } from "./ui";

type Item = { to: string; title: string; text: string; icon: typeof Camera };

const PRODUCT: Item[] = [
  { to: "/app/scan", title: "Photo scan", text: "Read a strip or box with your camera.", icon: Camera },
  { to: "/app/medicines", title: "Medicine list", text: "One list per person, saved on device.", icon: ClipboardList },
  { to: "/app/interactions", title: "Interaction check", text: "Graded notes for every pair on the list.", icon: Layers },
  { to: "/library", title: "Medicine library", text: "Browse every brand Medigyo knows.", icon: BookOpen },
];

const LEARN: Item[] = [
  { to: "/how-it-works", title: "How it works", text: "Scan, read, check, save — in one minute.", icon: Sparkles },
  { to: "/safety", title: "Safety rules", text: "What Medigyo will never do.", icon: ShieldCheck },
  { to: "/faq", title: "Questions", text: "Honest answers about limits and privacy.", icon: HelpCircle },
  { to: "/about", title: "About", text: "Why we built it, and for whom.", icon: BookOpen },
];

function Dropdown({ label, items }: { label: string; items: Item[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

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
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[13px] font-semibold transition ${
          open ? "bg-white/10 text-white" : "text-white/75 hover:text-white"
        }`}
      >
        {label}
        <ChevronDown size={13} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>

      <div
        className={`absolute left-1/2 top-full w-[30rem] -translate-x-1/2 pt-4 transition-all duration-300 ${
          open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"
        }`}
      >
        <div className="grid grid-cols-2 gap-1 rounded-2xl border border-white/10 bg-[#0d1512]/95 p-2 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)] backdrop-blur-xl">
          {items.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="group flex gap-3 rounded-xl p-3 transition hover:bg-white/[0.06]"
            >
              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand/15 text-brand transition group-hover:bg-brand group-hover:text-ink">
                <item.icon size={16} />
              </span>
              <span>
                <span className="block text-sm font-semibold text-white">{item.title}</span>
                <span className="mt-0.5 block text-[11px] leading-relaxed text-white/50">{item.text}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function MarketingNav() {
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setMobile(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`mx-auto flex h-16 max-w-7xl items-center gap-4 rounded-2xl border px-3 transition-all duration-500 sm:px-5 ${
          scrolled
            ? "border-white/10 bg-[#0a110e] shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)] backdrop-blur-2xl"
            : "border-white/10 bg-[#0a110e]"
        }`}
      >
        <Link to="/" aria-label="Medigyo home" className="shrink-0">
          <Logo light />
        </Link>

        <nav className="mx-auto hidden items-center gap-0.5 lg:flex">
          <Dropdown label="Product" items={PRODUCT} />
          <Dropdown label="Learn" items={LEARN} />
          {[
            ["About", "/about"],
            ["Library", "/library"],
          ].map(([label, to]) => (
            <Link
              key={to}
              to={to}
              className={`rounded-full px-3.5 py-2 text-[13px] font-semibold transition ${
                pathname === to ? "text-brand" : "text-white/75 hover:text-white"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <div className="hidden sm:block">
            <LangSwitch light />
          </div>
          <Link
            to="/app/scan"
            className="shine group hidden items-center gap-2 rounded-full bg-brand px-4 py-2.5 text-[13px] font-bold text-ink transition hover:bg-brand-2 sm:inline-flex"
          >
            <ScanLine size={15} />
            Scan a pack
            <ArrowUpRight size={14} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={mobile}
            onClick={() => setMobile((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white lg:hidden"
          >
            {mobile ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-x-3 top-24 overflow-hidden rounded-2xl border border-white/10 bg-[#0a110e]/98 backdrop-blur-2xl transition-all duration-300 lg:hidden ${
          mobile ? "pointer-events-auto max-h-[80vh] translate-y-0 opacity-100" : "pointer-events-none max-h-0 -translate-y-2 opacity-0"
        }`}
      >
        <div className="max-h-[80vh] overflow-y-auto p-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">Product</p>
          <div className="mt-2 grid gap-0.5">
            {PRODUCT.map((item) => (
              <Link key={item.to} to={item.to} className="flex items-center gap-3 rounded-xl p-3 hover:bg-white/5">
                <item.icon size={16} className="text-brand" />
                <span className="text-sm font-semibold text-white/85">{item.title}</span>
              </Link>
            ))}
          </div>
          <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">Learn</p>
          <div className="mt-2 grid gap-0.5">
            {LEARN.map((item) => (
              <Link key={item.to} to={item.to} className="flex items-center gap-3 rounded-xl p-3 hover:bg-white/5">
                <item.icon size={16} className="text-brand" />
                <span className="text-sm font-semibold text-white/85">{item.title}</span>
              </Link>
            ))}
          </div>
          <Link
            to="/app/scan"
            className="mt-5 flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-3.5 text-sm font-bold text-ink"
          >
            <ScanLine size={16} /> Scan a pack
          </Link>
          <div className="mt-4 flex justify-center">
            <LangSwitch light />
          </div>
        </div>
      </div>
    </header>
  );
}
