// Acceso a textos según el idioma del LanguageProvider.
import { useContext } from "react";
import { LanguageContext } from "./context.js";
import { es } from "./es.jsx";
import { en } from "./en.jsx";

const dictionaries = { es, en };

export function useLang() {
  return useContext(LanguageContext).lang;
}

export function useSetLang() {
  return useContext(LanguageContext).setLang;
}

export function useT() {
  return dictionaries[useLang()] ?? es;
}

/** Texto de un campo { es, en } (o string) en el idioma dado; si falta, cae a español. */
export function tx(field, lang = "es") {
  if (field == null) return "";
  if (typeof field !== "object" || Array.isArray(field)) return field;
  return field[lang] ?? field.es ?? "";
}
