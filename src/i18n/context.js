import { createContext } from "react";

export const LANGS = ["es", "en"];

export const LanguageContext = createContext({ lang: "es", setLang: () => {} });
