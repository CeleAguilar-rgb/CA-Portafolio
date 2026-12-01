import { useLang, useSetLang, useT } from "../../i18n/text.js";
import "./LangToggle.css";

/** Botón ES/EN: muestra el idioma al que cambia. */
export default function LangToggle({ className = "" }) {
  const t = useT().lang;
  const lang = useLang();
  const setLang = useSetLang();
  const next = lang === "es" ? "en" : "es";

  return (
    <button
      type="button"
      className={`lang-toggle ${className}`.trim()}
      lang={next}
      aria-label={t.switchTo}
      title={t.switchTo}
      onClick={() => setLang(next)}
    >
      {t.other}
    </button>
  );
}
