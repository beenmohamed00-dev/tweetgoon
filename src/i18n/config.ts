import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "./locales/en.json";
import fr from "./locales/fr.json";
import ko from "./locales/ko.json";
import ja from "./locales/ja.json";
import es from "./locales/es.json";
import de from "./locales/de.json";
import pt from "./locales/pt.json";
import it from "./locales/it.json";
import ar from "./locales/ar.json";
import tr from "./locales/tr.json";

export const SUPPORTED_LANGUAGES = [
  { code: "en", name: "English", flag: "🇺🇸", dir: "ltr" },
  { code: "es", name: "Español", flag: "🇪🇸", dir: "ltr" },
  { code: "fr", name: "Français", flag: "🇫🇷", dir: "ltr" },
  { code: "de", name: "Deutsch", flag: "🇩🇪", dir: "ltr" },
  { code: "it", name: "Italiano", flag: "🇮🇹", dir: "ltr" },
  { code: "pt", name: "Português", flag: "🇵🇹", dir: "ltr" },
  { code: "tr", name: "Türkçe", flag: "🇹🇷", dir: "ltr" },
  { code: "ar", name: "العربية", flag: "🇸🇦", dir: "rtl" },
  { code: "ja", name: "日本語", flag: "🇯🇵", dir: "ltr" },
  { code: "ko", name: "한국어", flag: "🇰🇷", dir: "ltr" },
] as const;

export const LANG_CODES = SUPPORTED_LANGUAGES.map((l) => l.code);
export type LangCode = typeof SUPPORTED_LANGUAGES[number]["code"];

export const isRTL = (code: string) =>
  SUPPORTED_LANGUAGES.find((l) => l.code === code)?.dir === "rtl";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      es: { translation: es },
      fr: { translation: fr },
      de: { translation: de },
      it: { translation: it },
      pt: { translation: pt },
      tr: { translation: tr },
      ar: { translation: ar },
      ja: { translation: ja },
      ko: { translation: ko },
    },
    fallbackLng: "en",
    supportedLngs: LANG_CODES as unknown as string[],
    interpolation: { escapeValue: false },
    detection: {
      order: ["path", "navigator", "htmlTag"],
      caches: [],
    },
  });

export default i18n;
