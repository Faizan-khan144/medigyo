import { useState } from "react";
import { Check, Plus, Settings as SettingsIcon, Trash2, Volume2, ShieldAlert, Mic, CircleAlert } from "lucide-react";
import { AdviseryLine, Button, Card, PageHead } from "../components/ui";
import { useI18n } from "../lib/i18n";
import { useStore } from "../lib/store";
import { CONDITIONS } from "../data/conditions";
import { LANGS } from "../lib/i18n";
import { hasVoiceFor } from "../lib/speech";

export default function Settings() {
  const { t, tx, lang, setLang } = useI18n();
  const store = useStore();
  const [newName, setNewName] = useState("");
  const [newConds, setNewConds] = useState<string[]>([]);
  const [report, setReport] = useState("");
  const [savedReport, setSavedReport] = useState(false);
  const [confirming, setConfirming] = useState(false);

  function addMember() {
    if (!newName.trim()) return;
    store.addMember(newName.trim(), newConds);
    setNewName("");
    setNewConds([]);
  }

  function submitReport() {
    if (!report.trim()) return;
    store.addReport(report.trim());
    setReport("");
    setSavedReport(true);
    setTimeout(() => setSavedReport(false), 2500);
  }

  return (
    <div>
      <PageHead icon={<SettingsIcon size={19} />} title={t("set_title")} />

      <div className="grid gap-4 lg:grid-cols-2">
        {/* language */}
        <Card className="p-5">
          <h2 className="text-sm font-bold text-ink/80">{t("language")}</h2>
          <div className="mt-3 grid gap-2">
            {LANGS.map((l) => (
              <button
                key={l.id}
                onClick={() => setLang(l.id)}
                className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm ring-1 transition ${
                  lang === l.id
                    ? "bg-brand/8 font-semibold text-brand ring-brand/30"
                    : "bg-white text-ink/65 ring-ink/10 hover:bg-ink/5"
                }`}
              >
                <span className={l.id === "ur" ? "urdu-text" : ""}>{l.native}</span>
                {lang === l.id && <Check size={15} />}
              </button>
            ))}
          </div>

          <h2 className="mt-6 flex items-center gap-2 text-sm font-bold text-ink/80">
            <Mic size={15} /> {t("voice_section")}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-ink/70">{t("voice_hint")}</p>
          <label className="mt-3 flex items-center justify-between rounded-xl bg-ink/4 px-3 py-2.5">
            <span className="flex items-center gap-2 text-sm text-ink/70">
              <Volume2 size={15} /> {t("listen")}
            </span>
            <input
              type="checkbox"
              checked={store.voice}
              onChange={(e) => store.setVoice(e.target.checked)}
              className="h-4 w-8 accent-[#0e8f78]"
            />
          </label>
          {!hasVoiceFor(lang) && (
            <p className="mt-2 flex items-start gap-1.5 rounded-lg bg-amber-50 px-3 py-2 text-[11px] leading-relaxed text-amber-800">
              <CircleAlert size={13} className="mt-0.5 shrink-0" />
              {tx({
                en: "This device may not have a voice for the selected language. Test it on the summary page.",
                ur: "اس آلے میں منتخب زبان کی آواز نہ ہو۔ سمری صفحے پر آزمائیں۔",
                roman: "Is device mein muntakhab zaban ki awaaz na ho. Summary page par azmayein.",
              })}
            </p>
          )}
        </Card>

        {/* family members */}
        <Card className="p-5">
          <h2 className="text-sm font-bold text-ink/80">{t("profile_section")}</h2>
          <p className="mt-1 text-xs text-ink/70">{t("cond_hint")}</p>

          <div className="mt-3 space-y-2">
            {store.members.map((m) => (
              <div key={m.id} className="rounded-xl bg-white p-3 ring-1 ring-ink/10">
                <div className="flex items-center justify-between gap-2">
                  <input
                    value={m.name}
                    onChange={(e) => store.updateMember(m.id, { name: e.target.value })}
                    className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-ink outline-none"
                  />
                  {store.members.length > 1 && (
                    <button
                      onClick={() => store.removeMember(m.id)}
                      className="grid h-7 w-7 place-items-center rounded-lg text-ink/70 transition hover:bg-red-50 hover:text-red-600"
                      aria-label={t("remove")}
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
                <div className="mt-2 flex flex-wrap gap-1">
                  {CONDITIONS.map((c) => {
                    const on = m.conditions.includes(c.id);
                    return (
                      <button
                        key={c.id}
                        onClick={() =>
                          store.updateMember(m.id, {
                            conditions: on ? m.conditions.filter((x) => x !== c.id) : [...m.conditions, c.id],
                          })
                        }
                        className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ring-1 transition ${
                          on
                            ? "bg-amber-100 text-amber-900 ring-amber-300"
                            : "bg-ink/3 text-ink/70 ring-transparent hover:bg-ink/8"
                        }`}
                      >
                        {tx(c.label)}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 rounded-xl border border-dashed border-ink/15 p-3">
            <input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder={t("member_name")}
              className="w-full rounded-lg bg-ink/4 px-3 py-2 text-sm outline-none placeholder:text-ink/70"
            />
            <div className="mt-2 flex flex-wrap gap-1">
              {CONDITIONS.map((c) => {
                const on = newConds.includes(c.id);
                return (
                  <button
                    key={c.id}
                    onClick={() => setNewConds(on ? newConds.filter((x) => x !== c.id) : [...newConds, c.id])}
                    className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ring-1 transition ${
                      on ? "bg-amber-100 text-amber-900 ring-amber-300" : "bg-ink/3 text-ink/70 ring-transparent hover:bg-ink/8"
                    }`}
                  >
                    {tx(c.label)}
                  </button>
                );
              })}
            </div>
            <Button variant="outline" className="mt-2 w-full" onClick={addMember}>
              <Plus size={14} /> {t("add_member")}
            </Button>
          </div>
        </Card>

        {/* reports */}
        <Card className="p-5">
          <h2 className="flex items-center gap-2 text-sm font-bold text-ink/80">
            <ShieldAlert size={15} /> {t("reports_section")}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-ink/70">{t("reports_hint")}</p>
          <textarea
            value={report}
            onChange={(e) => setReport(e.target.value)}
            placeholder={t("report_placeholder")}
            rows={3}
            className="mt-3 w-full resize-none rounded-xl bg-ink/4 px-3 py-2 text-sm outline-none placeholder:text-ink/70"
          />
          <div className="mt-2 flex items-center gap-2">
            <Button onClick={submitReport} disabled={!report.trim()}>
              {t("submit_report")}
            </Button>
            {savedReport && <span className="text-xs font-semibold text-brand">{t("report_saved")}</span>}
          </div>
          {store.reports.length > 0 && (
            <ul className="mt-3 space-y-1.5">
              {store.reports.slice(0, 4).map((r) => (
                <li key={r.id} className="rounded-lg bg-ink/3 px-3 py-2 text-[11px] text-ink/70">
                  <span className="me-1 text-ink/30">{new Date(r.at).toLocaleDateString()}</span>
                  {r.text}
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* privacy / about */}
        <Card className="p-5">
          <h2 className="text-sm font-bold text-ink/80">{t("privacy_section")}</h2>
          <p className="mt-1 text-xs leading-relaxed text-ink/70">{t("privacy_hint")}</p>
          {!confirming ? (
            <Button variant="outline" className="mt-3 text-red-600" onClick={() => setConfirming(true)}>
              <Trash2 size={14} /> {t("delete_all")}
            </Button>
          ) : (
            <div className="mt-3 rounded-xl bg-red-50 p-3 ring-1 ring-red-200">
              <p className="text-xs font-semibold text-red-800">{t("confirm_delete")}</p>
              <div className="mt-2 flex gap-2">
                <Button
                  variant="danger"
                  onClick={() => {
                    store.clearAll();
                    setConfirming(false);
                  }}
                >
                  {t("delete_all")}
                </Button>
                <Button variant="ghost" onClick={() => setConfirming(false)}>
                  {t("cancel")}
                </Button>
              </div>
            </div>
          )}

          <h2 className="mt-6 text-sm font-bold text-ink/80">{t("about_section")}</h2>
          <p className="mt-1 text-xs leading-relaxed text-ink/70">{t("about_text")}</p>
          <p className="mt-3 rounded-xl bg-ink/4 px-3 py-2 text-[11px] leading-relaxed text-ink/70">
            {t("footer_disclaimer")}
          </p>
        </Card>
      </div>

      <AdviseryLine />
    </div>
  );
}
