import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { dict, type Lang } from "@/lib/content";
import { extra } from "@/lib/extra";

type Ctx = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (typeof dict)["fr"];
  x: (typeof extra)["fr"];
};

const I18nContext = createContext<Ctx | null>(null);
const KEY = "adev-lang";

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved === "en" || saved === "fr") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (next: Lang) => {
    setLangState(next);
    localStorage.setItem(KEY, next);
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t: dict[lang], x: extra[lang] }}>{children}</I18nContext.Provider>
  );
}

export function useI18n() {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n outside provider");
  return value;
}
