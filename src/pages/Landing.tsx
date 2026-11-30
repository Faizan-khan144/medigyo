import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ScanLine,
  ShieldCheck,
  Languages,
  WifiOff,
  TriangleAlert,
  Copy,
  ChevronDown,
  ClipboardCheck,
  Mic,
  MapPin,
  BadgeCheck,
  Sparkles,
  Users,
  Camera,
  Braces,
  HeartPulse,
  Check,
  Plus,
  X,
} from "lucide-react";
import { SeverityPill } from "../components/ui";
import { Reveal, useScrollProgress } from "../components/Reveal";
import { FinalCta, StatsBand } from "../components/LandingSections";
import { WorkflowStepper } from "../components/WorkflowStepper";
import { MarketingNav } from "../components/MarketingNav";
import { MarketingFooter } from "../components/MarketingFooter";
import { useI18n } from "../lib/i18n";
import type { L } from "../lib/types";

const FEATURES: { tier: 1 | 2 | 3; icon: typeof ScanLine; title: L; text: L }[] = [
  {
    tier: 1, icon: Camera,
    title: { en: "Photo scan", ur: "تصویر سے اسکین", roman: "Tasveer se scan" },
    text: {
      en: "Read brand, strength, batch and expiry straight from the strip or box on your own device.",
      ur: "برانڈ، طاقت، بیچ اور expiry اپنے ہی آلے پر پتے سے پڑھیں۔",
      roman: "Brand, strength, batch aur expiry apne hi device par pattay se parhein.",
    },
  },
  {
    tier: 1, icon: Languages,
    title: { en: "Plain-language info", ur: "سادہ زبان میں معلومات", roman: "Saadi zaban mein maloomat" },
    text: {
      en: "What the medicine is used for and common cautions, in English, Urdu or Roman Urdu.",
      ur: "دوا کس کام آتی ہے اور عام احتیاط — انگریزی، اردو یا رومن اردو میں۔",
      roman: "Dawa kis kaam aati hai aur aam ehtiyat — English, Urdu ya Roman Urdu mein.",
    },
  },
  {
    tier: 1, icon: Users,
    title: { en: "One list per person", ur: "ہر فرد کی الگ فہرست", roman: "Har fard ki alag fehrist" },
    text: {
      en: "Keep a separate medicine list for every family member, saved only on this device.",
      ur: "ہر فرد کے لیے الگ فہرست، صرف اسی آلے پر محفوظ۔",
      roman: "Har fard ke liye alag fehrist, sirf isi device par mehfooz.",
    },
  },
  {
    tier: 1, icon: BadgeCheck,
    title: { en: "Expiry guard", ur: "expiry کا پہرہ", roman: "Expiry ka pehra" },
    text: {
      en: "Expired or nearly expired packs get a clear red or amber warning.",
      ur: "expire شدہ یا قریب الختم پتے پر واضح سرخ یا پیلی وارننگ۔",
      roman: "Expire shuda ya qareeb-ul-khatam pattay par wazeh surkh ya peeli warning.",
    },
  },
  {
    tier: 2, icon: Copy,
    title: { en: "Duplicate ingredient warning", ur: "دہرائے ingredient کی وارننگ", roman: "Dohraye ingredient ki warning" },
    text: {
      en: "If two medicines share an ingredient, Medigyo says so before you take a double dose.",
      ur: "اگر دو دواؤں میں ایک ہی ingredient ہو تو دہری خوراک سے پہلے خبردار کرتا ہے۔",
      roman: "Agar do dawaon mein ek hi ingredient ho to dohri khorak se pehle khabardar karta hai.",
    },
  },
  {
    tier: 2, icon: TriangleAlert,
    title: { en: "Interaction checker", ur: "تکراؤ کی جانچ", roman: "Takrao ki janch" },
    text: {
      en: "Every pair on the list is checked, with mild, moderate and severe grading plus a written note.",
      ur: "فہرست کا ہر جوڑ جانچا جاتا ہے، ہلکا، درمیانہ اور خطرناک درجے کے ساتھ۔",
      roman: "Fehrist ka har jor jancha jata hai, halka, darmiyana aur khatarnak darjay ke saath.",
    },
  },
  {
    tier: 2, icon: ClipboardCheck,
    title: { en: "Verification checklist", ur: "جانچ کی فہرست", roman: "Janch ki fehrist" },
    text: {
      en: "A short, honest checklist: DRAP number, batch, expiry and packaging print — what you can check yourself.",
      ur: "مختصر اور سچی فہرست: DRAP نمبر، بیچ، expiry اور پرنٹ — جو آپ خود جانچ سکتے ہیں۔",
      roman: "Mukhtasar aur sacchi fehrist: DRAP number, batch, expiry aur print — jo aap khud janch sakte hain.",
    },
  },
  {
    tier: 2, icon: HeartPulse,
    title: { en: "Caution profiles", ur: "احتیاطی پروفائل", roman: "Ehtiyati profile" },
    text: {
      en: "Pregnancy, asthma, kidney, liver, ulcer, heart and diabetes flags are added to every check.",
      ur: "حمل، دمہ، گردہ، جگر، السر، دل اور ذیابیطس کی احتیاطیں ہر جانچ میں شامل ہیں۔",
      roman: "Hamal, dama, gurda, jigar, ulcer, dil aur diabetes ki ehtiyatain har janch mein shamil hain.",
    },
  },
  {
    tier: 2, icon: ClipboardCheck,
    title: { en: "Pharmacist summary", ur: "فارماسسٹ سمری", roman: "Pharmacist summary" },
    text: {
      en: "A printable one-page summary to hand to the pharmacist: medicines, ingredients and every warning.",
      ur: "فارماسسٹ کے لیے ایک صفحے کی پرنٹ سمری: دوائیں، اجزاء اور ہر وارننگ۔",
      roman: "Pharmacist ke liye ek page ki print summary: dawaiyan, ajza aur har warning.",
    },
  },
  {
    tier: 3, icon: Mic,
    title: { en: "Urdu voice answers", ur: "اردو آواز میں جواب", roman: "Urdu awaaz mein jawab" },
    text: {
      en: "Tap listen and the same safe answer is read aloud — helpful for elderly parents.",
      ur: "سنیں دبائیں اور وہی محفوظ جواب بلند آواز میں — بزرگ والدین کے لیے مفید۔",
      roman: "Sunein dabayein aur wohi mehfooz jawab buland awaaz mein — buzurg walidain ke liye mufeed.",
    },
  },
  {
    tier: 3, icon: MapPin,
    title: { en: "Nearby pharmacies", ur: "قریبی فارمیسیاں", roman: "Qareebi pharmacies" },
    text: {
      en: "OpenStreetMap pharmacies around you, with a direct maps link.",
      ur: "آپ کے اردگرد OpenStreetMap سے فارمیسیاں، نقشے کے لنک کے ساتھ۔",
      roman: "Aap ke ird gird OpenStreetMap se pharmacies, naqshay ke link ke saath.",
    },
  },
  {
    tier: 3, icon: Sparkles,
    title: { en: "Suspicious pack report", ur: "مشکوک پتے کی رپورٹ", roman: "Mashkook pattay ki report" },
    text: {
      en: "Save a private note about what looked wrong — and take it to a licensed pharmacy or DRAP.",
      ur: "جو غلط لگا اس کا نجی نوٹ محفوظ کریں — اور لائسنس یافتہ فارمیسی یا DRAP کو لے جائیں۔",
      roman: "Jo ghalat laga us ka niji note mehfooz karein — aur licensed pharmacy ya DRAP ko le jayein.",
    },
  },
];

const STEPS = [
  { icon: Camera, title: "step_1_title", text: "step_1_text" },
  { icon: Braces, title: "step_2_title", text: "step_2_text" },
  { icon: Languages, title: "step_3_title", text: "step_3_text" },
  { icon: TriangleAlert, title: "step_4_title", text: "step_4_text" },
];

export default function Landing() {
  const { t, tx, lang } = useI18n();
  const rtl = lang === "ur";
  const { progress, y } = useScrollProgress();

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <div className="fixed inset-x-0 top-0 z-[60] h-0.5 bg-ink/10">
        <div
          className="h-full bg-gradient-to-r from-brand-deep via-brand to-brand-2"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <MarketingNav />

      {/* hero */}
      <section className="relative overflow-hidden pt-32 pb-14 sm:pt-40">
        <div className="glow absolute inset-0 -z-10 opacity-70" />
        <div className="grid-bg absolute inset-0 -z-10" />
        <div
          className="animate-blob pointer-events-none absolute -left-28 top-24 -z-10 h-80 w-80 rounded-full bg-brand/30 blur-[110px]"
          style={{ transform: `translate3d(0, ${Math.min(y * 0.12, 120)}px, 0)` }}
        />
        <div
          className="animate-blob pointer-events-none absolute -right-20 top-10 -z-10 h-96 w-96 rounded-full bg-brand-2/40 blur-[120px]"
          style={{ animationDelay: "-7s", transform: `translate3d(0, ${Math.min(y * 0.06, 70)}px, 0)` }}
        />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 lg:grid-cols-[1.06fr_0.94fr]">
          <div className="relative">
            <span
              className="hero-in inline-flex items-center gap-2 rounded-full border border-brand-deep/20 bg-white/70 px-3.5 py-1.5 text-xs font-bold text-brand-deep shadow-sm backdrop-blur"
              style={{ "--d": "0ms" } as CSSProperties}
            >
              <span className="h-1.5 w-1.5 animate-dot rounded-full bg-brand-deep" />
              {t("hero_eyebrow")}
            </span>

            <h1
              className="hero-in mt-6 font-display text-[2.7rem] font-extrabold leading-[1.02] tracking-[-0.045em] sm:text-[3.5rem] lg:text-[4.15rem]"
              style={{ "--d": "90ms" } as CSSProperties}
            >
              {t("hero_line1")}
              <br />
              <span className="relative inline-block">
                <span className="relative z-10 accent-line font-extrabold text-brand-deep">
                  {t("hero_line2")}
                </span>
              </span>
            </h1>

            <p
              className="hero-in mt-7 max-w-xl text-base leading-relaxed text-ink/65 sm:text-lg"
              dir={rtl ? "rtl" : "ltr"}
              style={{ "--d": "200ms" } as CSSProperties}
            >
              {t("hero_sub")}
            </p>

            <div
              className="hero-in mt-9 flex flex-wrap items-center gap-3"
              style={{ "--d": "300ms" } as CSSProperties}
            >
              <Link
                to="/app/scan"
                className="shine inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-paper shadow-[0_18px_40px_-20px_rgba(16,19,14,0.6)] transition hover:-translate-y-0.5 hover:bg-brand-deep"
              >
                <ScanLine size={17} /> {t("cta_scan")}
              </Link>
              <a
                href="#how"
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/60 px-6 py-3.5 text-sm font-bold text-ink/80 backdrop-blur transition hover:border-ink/30 hover:bg-white"
              >
                {t("cta_how")} <ArrowRight size={15} />
              </a>
            </div>

            <div
              className="hero-in mt-10 grid grid-cols-2 gap-3 text-[13px] font-semibold text-ink/60 sm:grid-cols-4"
              style={{ "--d": "400ms" } as CSSProperties}
            >
              {[
                { icon: ShieldCheck, key: "trust_free" },
                { icon: WifiOff, key: "trust_offline" },
                { icon: Languages, key: "trust_lang" },
                { icon: Users, key: "trust_private" },
              ].map((item) => (
                <div key={item.key} className="flex items-start gap-2">
                  <item.icon size={15} className="mt-0.5 shrink-0 text-brand-deep" />
                  <span>{t(item.key)}</span>
                </div>
              ))}
            </div>

            <a
              href="#problem"
              className="hero-in mt-10 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.25em] text-ink/60 transition hover:text-brand-deep"
              style={{ "--d": "500ms" } as CSSProperties}
            >
              <span className="grid h-8 w-8 place-items-center rounded-full border border-ink/15">
                <ChevronDown size={14} className="animate-bounce" />
              </span>
              {t("scroll_hint")}
            </a>
          </div>

          {/* phone mock */}
          <div
            className="tilt-wrap relative mx-auto w-full max-w-[25rem]"
            style={{ transform: `translate3d(0, ${Math.min(y * 0.05, 30)}px, 0)` }}
          >
            <div className="absolute -inset-10 -z-10 rounded-[4rem] bg-brand/25 blur-3xl" />
            <div className="absolute -inset-1 -z-10 rounded-[2.6rem] bg-gradient-to-br from-brand-deep/40 via-white to-brand-2/60 blur-[2px]" />

            <div className="tilt animate-float rounded-[2.4rem] border border-white/60 bg-white/80 p-2.5 shadow-[0_50px_120px_-45px_rgba(16,19,14,0.45)] backdrop-blur">
              <div className="relative overflow-hidden rounded-[1.9rem] bg-paper p-4">
                <div className="scan-sweep pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-brand/40 to-transparent" />

                <div className="flex items-center justify-between text-[11px] font-bold text-ink/60">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-5 w-5 overflow-hidden rounded-md">
                      <img src={`${import.meta.env.BASE_URL}icon.svg`} alt="" className="h-full w-full" />
                    </span>
                    Medigyo
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-deep" /> on-device
                  </span>
                </div>

                <div className="mt-4 rounded-2xl border border-ink/10 bg-white p-3.5 shadow-sm">
                  <div className="flex items-center gap-2 text-[11px] font-semibold text-ink/55">
                    <Camera size={12} /> Panadol Extra · strip
                  </div>
                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <p className="font-display text-lg font-bold tracking-tight sm:text-xl">Panadol Extra</p>
                    <SeverityPill severity="moderate" label="Duplicate" />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="rounded-md bg-brand/15 px-2 py-1 text-[11px] font-bold text-brand-deep">paracetamol 500mg</span>
                    <span className="rounded-md bg-brand/15 px-2 py-1 text-[11px] font-bold text-brand-deep">caffeine 65mg</span>
                  </div>
                  <div className="mt-3 rounded-xl bg-red-50 p-2.5 text-[11px] leading-relaxed text-red-700 ring-1 ring-red-200">
                    <span className="font-bold">Duplicate ingredient.</span> Calpol also contains paracetamol. Taking
                    both can double the dose.
                  </div>
                  <div className="mt-2 rounded-xl bg-amber-50 p-2.5 text-[11px] leading-relaxed text-amber-800 ring-1 ring-amber-200">
                    <span className="font-bold">Expiring soon.</span> 09/2026 — check the pack.
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] font-bold">
                  <div className="rounded-xl bg-ink px-3 py-2.5 text-center text-paper">Add to list</div>
                  <div className="rounded-xl bg-brand/30 px-3 py-2.5 text-center text-brand-deep">Listen in Urdu</div>
                </div>
                <p className="mt-3 text-center text-[11px] leading-relaxed text-ink/55">
                  Advisory only — not a doctor or pharmacist.
                </p>
              </div>
            </div>

            <div className="animate-float-2 absolute -left-28 top-40 hidden xl:block rounded-2xl border border-ink/10 bg-white/90 px-3 py-2 text-[11px] font-bold text-ink/75 shadow-xl backdrop-blur sm:block">
              <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-brand-deep" />
              Offline · on-device
            </div>
            <div
              className="animate-float absolute -right-24 top-60 hidden xl:block rounded-2xl border border-red-200 bg-red-50/95 px-3 py-2 text-[11px] font-bold text-red-700 shadow-xl backdrop-blur sm:block"
              style={{ animationDelay: "-2s" }}
            >
              <TriangleAlert size={12} className="mr-1 inline" />
              Duplicate ingredient
            </div>
            <div
              className="animate-float-2 absolute -bottom-8 left-1/2 hidden xl:block -translate-x-1/2 rounded-2xl border border-ink/10 bg-white/90 px-3 py-2 text-[11px] font-bold text-ink/75 shadow-xl backdrop-blur sm:block"
              style={{ animationDelay: "-4s" }}
            >
              <Mic size={12} className="mr-1 inline text-brand-deep" />
              Listen in Urdu
            </div>
          </div>
        </div>

        {/* brand marquee */}
        <div className="marquee-mask relative mt-16 overflow-hidden border-y border-ink/10 bg-white/40 py-5 backdrop-blur">
          <div className="marquee-track flex w-max gap-12 text-sm font-bold text-ink/55">
            {[...Array(2)].map((_, dup) => (
              <div key={dup} className="flex gap-12">
                {["Panadol", "Calpol", "Brufen", "Disprin", "Augmentin", "Risek", "Glucophage", "Tenormin", "Ventolin", "Warf", "Plavix", "Lexotanil"].map(
                  (b) => (
                    <span key={b + dup} className="whitespace-nowrap">
                      {b}
                    </span>
                  ),
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* problem */}
      <section id="problem" className="relative overflow-hidden bg-ink py-24 text-paper scroll-mt-24">
        <div className="grid-dark pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-brand/10 blur-[120px]" />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-4 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/[0.08] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              {t("problem_eyebrow")}
            </span>
            <h2 className="mt-6 font-display text-[2.4rem] font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-[3.4rem]">
              Medicines pile up.
              <br />
              <span className="text-brand">Nobody can say what repeats.</span>
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-paper/60">{t("problem_sub")}</p>

            <div className="mt-8 space-y-2.5">
              {[1, 2, 3].map((n) => (
                <Reveal
                  key={n}
                  delay={n * 80}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 transition hover:border-brand/30 hover:bg-white/[0.05]"
                >
                  <span className="flex items-center gap-3 text-sm font-medium text-paper/75">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-white/15 text-[10px] font-bold text-brand">
                      ?
                    </span>
                    {t(`problem_${n}_title`)}
                  </span>
                  <ArrowRight size={14} className="shrink-0 text-white/25 transition group-hover:translate-x-0.5 group-hover:text-brand" />
                </Reveal>
              ))}
            </div>

            <Link
              to="/how-it-works"
              className="mt-7 inline-flex items-center gap-1.5 rounded-full border border-brand/25 bg-brand/10 px-4 py-2.5 text-xs font-bold text-brand-2 transition hover:bg-brand/20"
            >
              One scan changes this <ArrowRight size={13} />
            </Link>
          </div>

          <div className="relative mx-auto h-[26rem] w-full max-w-md sm:h-[30rem]">
            {[
              { title: "Paper slips", text: "Illegible. Never updated.", cls: "left-0 top-2 -rotate-6" },
              { title: "Chat photos", text: "Buried in group chats.", cls: "right-0 top-24 rotate-3" },
              { title: "Old strips", text: "Expiry never checked.", cls: "left-10 bottom-20 rotate-2" },
              { title: "Two brands", text: "Same ingredient. Unknown.", cls: "right-6 bottom-2 -rotate-3" },
            ].map((card, i) => (
              <div
                key={card.title}
                className={`absolute w-48 rounded-2xl border border-white/10 bg-[#0d1713]/85 p-4 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] backdrop-blur ${card.cls} ${
                  i % 2 ? "animate-float-2" : "animate-float"
                }`}
                style={{ animationDelay: `${-i * 1.6}s` }}
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/[0.06] text-brand">
                  <Sparkles size={14} />
                </span>
                <p className="mt-3 font-display text-sm font-bold text-white">{card.title}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-white/45">{card.text}</p>
              </div>
            ))}

            <div className="animate-float-2 absolute left-1/2 top-1/2 w-56 -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-brand/30 bg-[#0d1713]/95 p-4 shadow-[0_40px_90px_-30px_rgba(116,184,142,0.4)] backdrop-blur">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand">One scan</p>
              <p className="mt-2 font-display text-base font-bold text-white">Panadol Extra</p>
              <p className="mt-1 font-mono text-[10px] text-white/40">paracetamol 500mg · caffeine</p>
              <div className="mt-3 flex items-center gap-2 rounded-lg bg-red-500/10 px-2.5 py-2 text-[10px] font-bold text-red-300 ring-1 ring-red-400/25">
                <span className="h-1.5 w-1.5 rounded-full bg-red-400" /> Duplicate with Calpol
              </div>
            </div>
          </div>
        </div>
      </section>

      <WorkflowStepper />

      {/* how */}
      <section id="how" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-deep">{t("sol_eyebrow")}</p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-extrabold leading-[1.03] tracking-[-0.04em] sm:text-5xl">
              {t("sol_title")}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink/65">{t("sol_sub")}</p>
        </div>

        <div className="relative mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <span className="pointer-events-none absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-ink/15 to-transparent lg:block" />
          {STEPS.map((step, idx) => (
            <Reveal
              key={step.title}
              delay={idx * 90}
              className="card-lift relative rounded-3xl border border-ink/10 bg-white p-6"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-sm font-bold text-paper">
                  {idx + 1}
                </span>
                <step.icon size={18} className="text-brand-deep" />
              </div>
              <h3 className="mt-5 font-display text-base font-bold tracking-tight">{t(step.title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65" dir={rtl ? "rtl" : "ltr"}>
                {t(step.text)}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* features */}
      <section id="features" className="scroll-mt-24 border-y border-ink/10 bg-ink2 py-24">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-deep">{t("feat_eyebrow")}</p>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.03] tracking-[-0.04em] sm:text-5xl">
            {t("feat_title")}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/65">{t("feat_sub")}</p>

          {[1, 2, 3].map((tier) => {
            const list = FEATURES.filter((f) => f.tier === tier);
            return (
              <div key={tier} className="mt-14">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span
                    className={`rounded-lg px-2 py-1 text-[11px] font-extrabold ${
                      tier === 1 ? "bg-ink/10 text-ink/60" : tier === 2 ? "bg-brand/25 text-brand-deep" : "bg-amber-400/20 text-amber-700"
                    }`}
                  >
                    T{tier}
                  </span>
                  <h3 className="font-display text-xl font-bold tracking-tight">{t(`tier_${tier}`)}</h3>
                  <span className="text-xs font-semibold text-ink/50">
                    {list.length} {tx({ en: "capabilities", ur: "خصوصیات", roman: "features" })}
                  </span>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((f, fi) => (
                    <Reveal
                      key={f.title.en}
                      delay={fi * 45}
                      className="card-lift group rounded-2xl border border-ink/10 bg-white p-5 hover:border-brand-deep/30"
                    >
                      <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand/15 text-brand-deep transition group-hover:bg-brand group-hover:text-ink">
                        <f.icon size={16} />
                      </span>
                      <h4 className="mt-3 text-sm font-bold">{tx(f.title)}</h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink/60" dir={rtl ? "rtl" : "ltr"}>
                        {tx(f.text)}
                      </p>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <StatsBand />

      {/* comparison */}
      <section className="mx-auto max-w-7xl px-4 py-24">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-deep">{t("cmp_eyebrow")}</p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl font-extrabold leading-[1.03] tracking-[-0.04em] sm:text-5xl">
          {t("cmp_title")}
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/65">{t("cmp_sub")}</p>

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          <Reveal className="rounded-3xl border border-ink/10 bg-white p-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink/60">{t("cmp_old_tag")}</p>
            <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink/80">{t("cmp_old_title")}</h3>
            <ul className="mt-6 space-y-3">
              {[1, 2, 3, 4].map((n) => (
                <li key={n} className="flex gap-3 text-sm leading-relaxed text-ink/55">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ink/8 text-ink/60">
                    <X size={12} />
                  </span>
                  {t(`cmp_old_${n}`)}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100} className="relative overflow-hidden rounded-3xl border border-brand-deep/25 bg-brand/12 p-7">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand/25 blur-2xl" />
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-deep">{t("cmp_new_tag")}</p>
            <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight">{t("cmp_new_title")}</h3>
            <ul className="mt-6 space-y-3">
              {[1, 2, 3, 4].map((n) => (
                <li key={n} className="flex gap-3 text-sm font-medium leading-relaxed text-ink/75">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-deep text-white">
                    <Check size={12} />
                  </span>
                  {t(`cmp_new_${n}`)}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* demo */}
      <section className="relative overflow-hidden bg-ink py-24 text-paper">
        <div className="grid-dark pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-brand/20 blur-[110px]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-2">{t("demo_eyebrow")}</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.03] tracking-[-0.04em] sm:text-5xl">
              {t("demo_title")}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-paper/65">{t("demo_sub")}</p>
            <ol className="mt-8 space-y-4">
              {[1, 2, 3, 4, 5].map((n) => (
                <li key={n} className="flex gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/20 text-[11px] font-bold text-brand-2">
                    {n}
                  </span>
                  <p className="text-sm leading-relaxed text-paper/70" dir={rtl ? "rtl" : "ltr"}>
                    {t(`demo_${n}`)}
                  </p>
                </li>
              ))}
            </ol>
            <Link
              to="/app/scan"
              className="shine mt-9 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:bg-brand-2"
            >
              {t("cta_scan")} <ArrowRight size={15} />
            </Link>
          </div>

          <div className="space-y-3">
            <Reveal className="rounded-2xl border border-red-400/25 bg-red-500/10 p-5 backdrop-blur">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-bold text-red-300">Duplicate ingredient</span>
                <SeverityPill severity="severe" light label={tx({ en: "Severe", ur: "خطرناک", roman: "Khatarnak" })} />
              </div>
              <p className="mt-2 font-display text-lg font-bold">Panadol &amp; Calpol</p>
              <p className="mt-1 text-xs leading-relaxed text-paper/65">
                {tx({
                  en: "Both contain paracetamol. Taking both can mean a double dose.",
                  ur: "دونوں میں paracetamol ہے۔ دونوں لینا دہری خوراک ہو سکتا ہے۔",
                  roman: "Dono mein paracetamol hai. Dono lena dohri khorak ho sakta hai.",
                })}
              </p>
            </Reveal>
            <Reveal delay={80} className="rounded-2xl border border-orange-400/25 bg-orange-500/10 p-5 backdrop-blur">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-bold text-orange-300">Interaction</span>
                <SeverityPill severity="moderate" light label={tx({ en: "Moderate", ur: "درمیانہ", roman: "Darmiyana" })} />
              </div>
              <p className="mt-2 font-display text-lg font-bold">Glucophage &amp; Prednisolone</p>
              <p className="mt-1 text-xs leading-relaxed text-paper/65">
                {tx({
                  en: "Steroids raise blood sugar, so diabetes control may worsen.",
                  ur: "سٹیرائڈ شوگر بڑھاتے ہیں، ذیابیطس کا کنٹرول بگڑ سکتا ہے۔",
                  roman: "Steroid sugar barhatay hain, diabetes ka control bigar sakta hai.",
                })}
              </p>
            </Reveal>
            <Reveal delay={160} className="rounded-2xl border border-paper/10 bg-paper/[0.04] p-5 backdrop-blur">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-bold text-paper/70">{t("expiry")}</span>
                <SeverityPill severity="none" light label={t("expiry_ok")} />
              </div>
              <p className="mt-2 font-display text-lg font-bold">Risek 20mg</p>
              <p className="mt-1 text-xs text-paper/60">Batch RSK-2291 · 04/2028</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* who */}
      <section className="mx-auto max-w-7xl px-4 py-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-deep">{t("who_eyebrow")}</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.03] tracking-[-0.04em] sm:text-5xl">
              {t("who_title")}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/65">{t("who_sub")}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {["who_1", "who_2", "who_3", "who_4", "who_5", "who_6"].map((key, i) => (
              <Reveal
                key={key}
                delay={i * 60}
                className="card-lift flex items-start gap-3 rounded-2xl border border-ink/10 bg-white p-4 text-sm font-medium text-ink/70"
              >
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/20 text-brand-deep">
                  <Users size={13} />
                </span>
                {t(key)}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* safety */}
      <section id="safety" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-24">
        <Reveal className="overflow-hidden rounded-[2rem] border border-ink/10 bg-white p-8 shadow-[0_30px_80px_-50px_rgba(16,19,14,0.4)] sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand/20 text-brand-deep">
                <ShieldCheck size={20} />
              </span>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-brand-deep">{t("safety_eyebrow")}</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.04em] sm:text-4xl">
                {t("safety_title")}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">{t("safety_sub")}</p>
            </div>
            <ul className="space-y-2.5 text-sm text-ink/70">
              {[
                { en: "Never says a combination is “safe”.", ur: "کبھی نہیں کہتا کہ کوئی ملاپ ”محفوظ“ ہے۔", roman: "Kabhi nahi kehta ke koi milaap “mehfooz” hai." },
                { en: "Never gives doses or strengths to take.", ur: "کبھی خوراک یا مقدار نہیں بتاتا۔", roman: "Kabhi khorak ya miqdar nahi batata." },
                { en: "Does not claim to detect counterfeit medicine.", ur: "جعلی دوا پکڑنے کا دعویٰ نہیں کرتا۔", roman: "Jaali dawa pakrne ka dawa nahi karta." },
                { en: "Data stays on this device. One tap deletes it.", ur: "ڈیٹا اسی آلے پر رہتا ہے۔ ایک دباؤ میں حذف۔", roman: "Data isi device par rehta hai. Ek dabao mein delete." },
              ].map((item) => (
                <li key={item.en} className="flex gap-2.5 rounded-xl bg-paper p-3.5">
                  <Check size={16} className="mt-0.5 shrink-0 text-brand-deep" />
                  <span dir={rtl ? "rtl" : "ltr"}>{tx(item)}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* faq preview */}
      <section className="mx-auto max-w-4xl px-4 pb-24">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-deep">Straight answers</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">
            The questions everyone asks.
          </h2>
        </div>
        <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
          {[
            ["Can I trust it instead of a doctor?", "No. It is a reading aid, not advice. Every warning ends with the same line: take advice from a doctor or pharmacist."],
            ["Does it work without internet?", "Yes. The app, the medicine data and your list are stored on the device. Only the pharmacy map needs a connection."],
            ["Does it send my medicine list anywhere?", "No. There is no account and no server copy. Clearing the app data removes everything."],
          ].map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left">
                <span className="font-display text-base font-bold tracking-tight sm:text-lg">{q}</span>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink/15 transition group-open:rotate-45 group-open:border-brand-deep group-open:text-brand-deep">
                  <Plus size={15} />
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/65">{a}</p>
            </details>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/faq" className="inline-flex items-center gap-2 text-sm font-bold text-brand-deep hover:underline">
            Read all questions <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      <FinalCta />

      <MarketingFooter />
    </div>
  );
}
