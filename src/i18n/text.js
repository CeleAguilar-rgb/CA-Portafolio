// Acceso a textos. Por ahora solo español; en la fase 6 useLang/useT pasan a leer el LanguageProvider.
import { es } from "./es.jsx";

const dictionaries = { es };

export function useLang() {
  return "es";
}

export function useT() {
  return dictionaries[useLang()];
}

/** Texto de un campo { es, en } (o string) en el idioma dado; si falta, cae a español. */
export function tx(field, lang = "es") {
  if (field == null) return "";
  if (typeof field !== "object" || Array.isArray(field)) return field;
  return field[lang] ?? field.es ?? "";
}
