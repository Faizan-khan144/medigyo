import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Camera,
  Check,
  ChevronDown,
  FileImage,
  Loader2,
  Plus,
  ScanLine,
  ShieldCheck,
  Volume2,
  X,
} from "lucide-react";
import { AdviseryLine, Button, Card } from "../components/ui";
import { BrandSearch } from "../components/BrandSearch";
import { BrandFacts, ExpiryBanner, SafetyChecks } from "../components/BrandCard";
import { useI18n } from "../lib/i18n";
import { useStore } from "../lib/store";
import { readPack } from "../lib/ocr";
import { matchText, parseBatch, parseExpiry } from "../lib/matching";
import { brandById } from "../lib/matching";
import { speak } from "../lib/speech";
import type { Brand } from "../lib/types";

const DEMO_IDS = ["panadol", "calpol", "disprin"];

export default function Scan() {
  const { t, tx, lang } = useI18n();
  const store = useStore();
  const fileRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);

  const [preview, setPreview] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState("");
  const [ocrText, setOcrText] = useState("");
  const [showText, setShowText] = useState(false);
  const [expiry, setExpiry] = useState<string | undefined>();
  const [batch, setBatch] = useState<string | undefined>();
  const [selected, setSelected] = useState<Brand | null>(null);
  const [candidates, setCandidates] = useState<{ brand: Brand; score: number }[]>([]);
  const [added, setAdded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [showVerify, setShowVerify] = useState(false);

  async function handleFile(file: File) {
    setPreview(URL.createObjectURL(file));
    setScanning(true);
    setProgress(0);
    setPhase("");
    setOcrText("");
    setSelected(null);
    setCandidates([]);
    setAdded(false);
    setFailed(false);
    setExpiry(undefined);
    setBatch(undefined);

    try {
      const text = await readPack(file, (pct, label) => {
        setProgress(pct);
        setPhase(label);
      });
      setOcrText(text);
      const matches = matchText(text);
      setCandidates(matches);
      if (matches.length && matches[0].score >= 45) {
        setSelected(matches[0].brand);
      } else {
        setFailed(true);
      }
      setExpiry(parseExpiry(text));
      setBatch(parseBatch(text));
    } catch {
      setFailed(true);
    } finally {
      setScanning(false);
    }
  }

  function pick(brand: Brand) {
    setSelected(brand);
    setFailed(false);
    setAdded(false);
  }

  function add() {
    if (!selected) return;
    store.addMed(selected.id, { expiry, batch });
    setAdded(true);
  }

  function listen() {
    if (!selected) return;
    const ings = selected.ing.map((i) => i).join(", ");
    const text = `${selected.name}. ${tx(selected.uses)}. ${t("ingredients")}: ${ings}. ${t("disclaimer_short")}`;
    speak(text, lang);
  }

  return (
    <div>
      <div className="relative mb-6 overflow-hidden rounded-[1.8rem] border border-ink/10 bg-white p-6 sm:p-8">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-brand/30 blur-[80px]" />
        <div className="relative flex flex-wrap items-end justify-between gap-5">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-deep/20 bg-brand/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-deep">
              <ScanLine size={12} /> On-device scan
            </span>
            <h1 className="mt-3 font-display text-[2rem] font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-4xl">
              {t("scan_title")}
            </h1>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink/60">{t("scan_sub")}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { icon: ShieldCheck, label: "Photo stays on device" },
              { icon: Check, label: "Advisory only" },
            ].map((chip) => (
              <span
                key={chip.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-paper px-3 py-1.5 text-[11px] font-semibold text-ink/60"
              >
                <chip.icon size={12} className="text-brand-deep" /> {chip.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* scanner */}
        <Card className="p-4 sm:p-5">
          <input
            ref={cameraRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
              e.target.value = "";
            }}
          />
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
              e.target.value = "";
            }}
          />

          {preview ? (
            <div className="relative overflow-hidden rounded-xl bg-ink/5">
              <img src={preview} alt="Medicine pack" className="max-h-64 w-full object-contain" />
              {scanning && (
                <div className="absolute inset-0 grid place-items-center bg-ink/60 backdrop-blur-sm">
                  <div className="text-center text-white">
                    <Loader2 size={26} className="mx-auto animate-spin" />
                    <p className="mt-2 text-xs font-semibold">{t("scanning")}</p>
                    <p className="mt-0.5 text-[11px] text-white/60">
                      {phase} {progress > 0 ? `· ${progress}%` : ""}
                    </p>
                    <div className="mx-auto mt-2 h-1 w-32 overflow-hidden rounded-full bg-white/20">
                      <div className="h-full bg-brand transition-all" style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                </div>
              )}
              <button
                onClick={() => {
                  setPreview(null);
                  setSelected(null);
                  setFailed(false);
                  setOcrText("");
                }}
                className="absolute end-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-ink/60 text-white"
                aria-label={t("close")}
              >
                <X size={14} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => cameraRef.current?.click()}
              className="group relative grid w-full place-items-center overflow-hidden rounded-2xl border-2 border-dashed border-ink/15 bg-gradient-to-b from-brand/[0.06] to-transparent py-14 transition hover:border-brand-deep/45 hover:from-brand/10"
            >
              <span className="pointer-events-none absolute left-3 top-3 h-6 w-6 rounded-tl-lg border-l-2 border-t-2 border-brand-deep/40" />
              <span className="pointer-events-none absolute right-3 top-3 h-6 w-6 rounded-tr-lg border-r-2 border-t-2 border-brand-deep/40" />
              <span className="pointer-events-none absolute bottom-3 left-3 h-6 w-6 rounded-bl-lg border-b-2 border-l-2 border-brand-deep/40" />
              <span className="pointer-events-none absolute bottom-3 right-3 h-6 w-6 rounded-br-lg border-b-2 border-r-2 border-brand-deep/40" />
              <span className="scan-sweep pointer-events-none absolute inset-x-6 top-0 h-16 bg-gradient-to-b from-brand/25 to-transparent" />
              <span className="relative grid h-16 w-16 place-items-center rounded-2xl bg-ink text-paper shadow-lg transition group-hover:scale-105">
                <Camera size={26} />
              </span>
              <span className="relative mt-4 text-base font-bold">{t("take_photo")}</span>
              <span className="relative mt-1 max-w-xs px-6 text-center text-xs leading-relaxed text-ink/55">
                {t("scan_sub")}
              </span>
            </button>
          )}

          <div className="mt-3 flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => cameraRef.current?.click()}>
              <Camera size={15} /> {t("take_photo")}
            </Button>
            <Button variant="ghost" className="flex-1" onClick={() => fileRef.current?.click()}>
              <FileImage size={15} /> {t("upload_photo")}
            </Button>
          </div>

          <div className="mt-5 border-t border-ink/8 pt-4">
            <p className="text-xs font-semibold text-ink/70">{t("or_type")}</p>
            <div className="mt-2">
              <BrandSearch onPick={pick} />
            </div>
          </div>

          <div className="mt-4">
            <p className="text-[11px] font-semibold text-ink/70">{t("demo_eyebrow")}</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {DEMO_IDS.map((id) => {
                const b = brandById.get(id);
                if (!b) return null;
                return (
                  <button
                    key={id}
                    onClick={() => pick(b)}
                    className="rounded-lg bg-ink/5 px-2.5 py-1 text-xs font-semibold text-ink/65 transition hover:bg-brand/10 hover:text-brand"
                  >
                    {b.name}
                  </button>
                );
              })}
            </div>
          </div>

          {ocrText && (
            <div className="mt-4">
              <button
                onClick={() => setShowText((s) => !s)}
                className="flex w-full items-center justify-between rounded-lg bg-ink/4 px-3 py-2 text-xs font-semibold text-ink/70"
              >
                {t("ocr_text")}
                <ChevronDown size={14} className={`transition ${showText ? "rotate-180" : ""}`} />
              </button>
              {showText && (
                <pre className="mt-1.5 max-h-32 overflow-auto whitespace-pre-wrap rounded-lg bg-ink px-3 py-2 text-[11px] leading-relaxed text-white/60">
                  {ocrText}
                </pre>
              )}
            </div>
          )}

          {failed && (
            <p className="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900 ring-1 ring-amber-200">
              {t("scan_failed")}
            </p>
          )}
        </Card>

        {/* result */}
        <div className="space-y-4">
          {!selected && !failed && (
            <>
              <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white">
                <div className="relative overflow-hidden border-b border-ink/10 bg-gradient-to-br from-brand/15 to-transparent p-5">
                  <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" />
                  <p className="relative text-[10px] font-bold uppercase tracking-[0.2em] text-brand-deep">
                    What happens next
                  </p>
                  <h2 className="relative mt-1.5 font-display text-lg font-bold tracking-tight">
                    One photo, three answers.
                  </h2>
                </div>
                <div className="divide-y divide-ink/8">
                  {[
                    { n: "01", title: "The pack is read", text: "Brand, strength, batch and expiry are pulled from the label on this device." },
                    { n: "02", title: "The list is checked", text: "Duplicate ingredients and known interactions are checked against this person's list." },
                    { n: "03", title: "You decide", text: "Add it, or take the pack and the note to a pharmacist. Medigyo never prescribes." },
                  ].map((row) => (
                    <div key={row.n} className="flex gap-3 p-4">
                      <span className="font-mono text-[10px] font-bold text-brand-deep/60">{row.n}</span>
                      <div>
                        <p className="text-xs font-bold">{row.title}</p>
                        <p className="mt-0.5 text-[11px] leading-relaxed text-ink/55">{row.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-ink/10 bg-white p-4">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/45">
                    {store.activeMember?.name}&rsquo;s list
                  </p>
                  <Link to="/app/medicines" className="text-[11px] font-bold text-brand-deep hover:underline">
                    View all
                  </Link>
                </div>
                {store.memberMeds().length === 0 ? (
                  <p className="mt-2 text-[11px] leading-relaxed text-ink/55">
                    Nothing saved yet. Scan a pack or type a name to start.
                  </p>
                ) : (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {store.memberMeds().slice(0, 8).map((rec) => {
                      const b = brandById.get(rec.brandId);
                      if (!b) return null;
                      return (
                        <span
                          key={rec.id}
                          className="rounded-lg bg-paper px-2 py-1 text-[11px] font-semibold text-ink/65 ring-1 ring-ink/8"
                        >
                          {b.name}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
                <ShieldCheck size={16} className="mt-0.5 shrink-0 text-amber-700" />
                <p className="text-[11px] leading-relaxed text-amber-900/80">
                  <span className="font-bold">Advisory only.</span> {t("adhoc_warning")}
                </p>
              </div>
            </>
          )}

          {selected && (
            <Card className="p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-brand">{t("brand")}</p>
                  <h2 className="font-display text-2xl font-extrabold tracking-[-0.03em]">{selected.name}</h2>
                  <p className="mt-0.5 text-xs capitalize text-ink/70">
                    {selected.form} · {selected.otc ? "OTC" : tx({ en: "Prescription", ur: "نسخہ", roman: "Prescription" })}
                  </p>
                </div>
                <div className="flex shrink-0 gap-1.5">
                  <button
                    onClick={listen}
                    className="grid h-9 w-9 place-items-center rounded-xl bg-brand/10 text-brand transition hover:bg-brand/15"
                    aria-label={t("listen")}
                  >
                    <Volume2 size={16} />
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <BrandFacts brand={selected} />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-ink/70">{t("expiry")}</p>
                  <div className="mt-1">
                    <ExpiryBanner value={expiry} />
                  </div>
                  {batch && (
                    <p className="mt-1 text-[11px] text-ink/70">
                      {t("batch")}: <span className="font-mono font-semibold text-ink/70">{batch}</span>
                    </p>
                  )}
                </div>

                <div>
                  <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-ink/70">
                    {tx({ en: "Safety check with this list", ur: "اس فہرست کے ساتھ جانچ", roman: "Is fehrist ke saath janch" })}
                  </p>
                  <SafetyChecks brandId={selected.id} />
                </div>

                <div className="flex gap-2 pt-1">
                  <Button className="flex-1" onClick={add} disabled={added}>
                    {added ? <Check size={15} /> : <Plus size={15} />}
                    {added ? t("added") : t("add_to_list")}
                  </Button>
                  <Link
                    to="/app/medicines"
                    className="inline-flex items-center justify-center rounded-xl border border-ink/15 px-3 text-sm font-semibold text-ink/70 transition hover:bg-ink/5"
                  >
                    {t("app_medicines")}
                  </Link>
                </div>

                <p className="text-center text-[11px] leading-relaxed text-ink/70">
                  {store.activeMember?.name} · {t("disclaimer_short")}
                </p>
              </div>
            </Card>
          )}

          {candidates.length > 1 && (
            <Card className="p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-ink/70">{t("candidates")}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {candidates.map((c) => (
                  <button
                    key={c.brand.id}
                    onClick={() => setSelected(c.brand)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold ring-1 transition ${
                      selected?.id === c.brand.id
                        ? "bg-brand/10 text-brand ring-brand/30"
                        : "bg-white text-ink/70 ring-ink/10 hover:bg-ink/5"
                    }`}
                  >
                    {c.brand.name} · {c.score}%
                  </button>
                ))}
              </div>
            </Card>
          )}

          {/* verification checklist */}
          <Card className="p-4">
            <button
              onClick={() => setShowVerify((s) => !s)}
              className="flex w-full items-center justify-between text-sm font-bold text-ink/80"
            >
              <span className="inline-flex items-center gap-2">
                <ShieldCheck size={16} className="text-brand" /> {t("verify_title")}
              </span>
              <ChevronDown size={16} className={`text-ink/70 transition ${showVerify ? "rotate-180" : ""}`} />
            </button>
            {showVerify && (
              <div className="mt-3 space-y-2">
                {["verify_1", "verify_2", "verify_3", "verify_4"].map((k) => (
                  <p key={k} className="flex items-start gap-2 text-xs leading-relaxed text-ink/65">
                    <Check size={13} className="mt-0.5 shrink-0 text-brand" />
                    {t(k)}
                  </p>
                ))}
                <p className="rounded-lg bg-ink/4 px-3 py-2 text-[11px] leading-relaxed text-ink/70">
                  {t("verify_note")}
                </p>
              </div>
            )}
          </Card>
        </div>
      </div>

      <AdviseryLine />
    </div>
  );
}
