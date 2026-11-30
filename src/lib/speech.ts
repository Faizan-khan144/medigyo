import type { Lang } from "./types";

const LANG_TAG: Record<Lang, string> = {
  en: "en-US",
  ur: "ur-PK",
  roman: "ur-PK",
};

export function speechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

let cachedVoices: SpeechSynthesisVoice[] = [];

function voices(): SpeechSynthesisVoice[] {
  if (!speechSupported()) return [];
  if (cachedVoices.length === 0) cachedVoices = window.speechSynthesis.getVoices();
  return cachedVoices;
}

export function hasVoiceFor(lang: Lang): boolean {
  const tag = LANG_TAG[lang].slice(0, 2);
  return voices().some((v) => v.lang.toLowerCase().startsWith(tag));
}

export function speak(text: string, lang: Lang): boolean {
  if (!speechSupported() || !text.trim()) return false;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = LANG_TAG[lang];
  utter.rate = lang === "en" ? 0.98 : 0.9;
  const tag = LANG_TAG[lang].slice(0, 2);
  const match = voices().find((v) => v.lang.toLowerCase().startsWith(tag));
  if (match) utter.voice = match;
  window.speechSynthesis.speak(utter);
  return true;
}

export function stopSpeaking(): void {
  if (speechSupported()) window.speechSynthesis.cancel();
}
