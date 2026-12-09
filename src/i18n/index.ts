import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import de from "./locales/de.json";
import es from "./locales/es.json";
import fr from "./locales/fr.json";
import hi from "./locales/hi.json";
import it from "./locales/it.json";
import nl from "./locales/nl.json";
import pl from "./locales/pl.json";
import pt from "./locales/pt.json";
import ru from "./locales/ru.json";
import uk from "./locales/uk.json";
import tr from "./locales/tr.json";
import cs from "./locales/cs.json";
import hu from "./locales/hu.json";
import ro from "./locales/ro.json";
import sv from "./locales/sv.json";
import el from "./locales/el.json";
import sr from "./locales/sr.json";
import hr from "./locales/hr.json";
import id from "./locales/id.json";
import vi from "./locales/vi.json";
import ar from "./locales/ar.json";
import ur from "./locales/ur.json";
import bn from "./locales/bn.json";
import zh from "./locales/zh.json";
import ja from "./locales/ja.json";
import ko from "./locales/ko.json";

// English is the source, and every other language is translated from it. Add a language here, in LANGUAGES, and as a
// file in locales/ with the same keys as en.json (locales.test.ts checks).
export const resources = {
  en: { translation: en },
  es: { translation: es },
  de: { translation: de },
  fr: { translation: fr },
  it: { translation: it },
  nl: { translation: nl },
  pl: { translation: pl },
  hi: { translation: hi },
  pt: { translation: pt },
  ru: { translation: ru },
  uk: { translation: uk },
  tr: { translation: tr },
  cs: { translation: cs },
  hu: { translation: hu },
  ro: { translation: ro },
  sv: { translation: sv },
  el: { translation: el },
  sr: { translation: sr },
  hr: { translation: hr },
  id: { translation: id },
  vi: { translation: vi },
  ar: { translation: ar },
  ur: { translation: ur },
  bn: { translation: bn },
  zh: { translation: zh },
  ja: { translation: ja },
  ko: { translation: ko },
} as const;

export type Language = keyof typeof resources;

// Each in its own language, so people can find theirs whatever the app is showing
export const LANGUAGES: Record<Language, string> = {
  en: "English",
  es: "Español",
  de: "Deutsch",
  fr: "Français",
  it: "Italiano",
  nl: "Nederlands",
  pl: "Polski",
  hi: "हिन्दी",
  pt: "Português",
  ru: "Русский",
  uk: "Українська",
  tr: "Türkçe",
  cs: "Čeština",
  hu: "Magyar",
  ro: "Română",
  sv: "Svenska",
  el: "Ελληνικά",
  sr: "Српски",
  hr: "Hrvatski",
  id: "Bahasa Indonesia",
  vi: "Tiếng Việt",
  ar: "العربية",
  ur: "اردو",
  bn: "বাংলা",
  zh: "中文（简体）",
  ja: "日本語",
  ko: "한국어",
};

// Where a language picked in the app is kept, which the detector reads first
export const STORAGE_KEY = "i18nextLng";

// The page's language and text direction follow the app's, for screen readers and right-to-left languages. The one
// shown, rather than the one asked for, which falls back to English when it has no translation.
i18n.on("languageChanged", (lng: string) => {
  if (typeof document === "undefined") return;
  const shown: string = i18n.resolvedLanguage ?? lng;
  document.documentElement.lang = shown;
  document.documentElement.dir = i18n.dir(shown);
});

// Synchronous, as every language is bundled, so text is ready before the first render and in code outside React
void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    supportedLngs: Object.keys(resources),
    // "es-MX" uses "es"
    load: "languageOnly",
    // A language picked in the app wins over the browser's. Nothing is saved until then, so the app follows a change
    // to the phone's language.
    detection: { order: ["localStorage", "navigator"], lookupLocalStorage: STORAGE_KEY, caches: [] },
    // Tests check the English text, whatever the machine's language
    ...(import.meta.env.MODE === "test" ? { lng: "en" } : {}),
    // React escapes text already
    interpolation: { escapeValue: false },
    initAsync: false,
  });

// Switches language and remembers it. Storage can be unavailable (e.g. blocked site data), when the choice lasts
// until the page closes.
export const setLanguage = (language: Language) => {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Not saved, but still switched
  }
  void i18n.changeLanguage(language);
};

export default i18n;
