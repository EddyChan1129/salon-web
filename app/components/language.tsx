"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { cantonese } from "../messages";

export type Language = "yue-Hant-HK" | "en";
export const defaultLanguage: Language = "yue-Hant-HK";
const storageKey = "nagi-language";
const changeEvent = "nagi-language-change";
let sessionLanguage: Language | undefined;

function subscribe(onChange: () => void) {
  window.addEventListener(changeEvent, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(changeEvent, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getLanguage(): Language {
  if (sessionLanguage) return sessionLanguage;
  try {
    if (localStorage.getItem(storageKey) === "en") return "en";
  } catch {
    // The switch still works when storage is blocked.
  }
  return defaultLanguage;
}

function setLanguage(language: Language) {
  try {
    localStorage.setItem(storageKey, language);
    sessionLanguage = undefined;
  } catch {
    sessionLanguage = language;
  }
  window.dispatchEvent(new Event(changeEvent));
}

const LanguageContext = createContext<Language>(defaultLanguage);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(subscribe, getLanguage, () => defaultLanguage);
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return <LanguageContext.Provider value={language}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const language = useContext(LanguageContext);

  function t(text: string, values?: Record<string, string | number>) {
    const message = language !== "en" && Object.hasOwn(cantonese, text) ? cantonese[text] : text;
    return values ? message.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match)) : message;
  }

  return { language, t };
}

export function Copy({ text, values }: { text: string; values?: Record<string, string | number> }) {
  return useLanguage().t(text, values);
}

export function LanguageSwitch() {
  const { language } = useLanguage();
  const nextLanguage = language === "en" ? defaultLanguage : "en";

  return (
    <button type="button" className="language-switch" lang={nextLanguage} onClick={() => setLanguage(nextLanguage)}>
      {nextLanguage === "en" ? "English" : "廣東話"}
    </button>
  );
}
