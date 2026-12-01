import { useEffect, useMemo, useState } from "react";
import { LANGS, LanguageContext } from "./context.js";

const KEY = "lang";

// ?lang=en en la URL → localStorage → idioma del navegador → español.
function initialLang() {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (LANGS.includes(fromUrl)) return fromUrl;
    const saved = localStorage.getItem(KEY);
    if (LANGS.includes(saved)) return saved;
  } catch {
    // localStorage bloqueado: seguimos con el navegador.
  }
  return navigator.language?.toLowerCase().startsWith("es") ? "es" : "en";
}

export default function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang(next) {
        if (!LANGS.includes(next)) return;
        setLangState(next);
        // Un ?lang= en la URL ya no manda después de elegir a mano.
        const url = new URL(window.location.href);
        if (url.searchParams.has("lang")) {
          url.searchParams.delete("lang");
          window.history.replaceState(window.history.state, "", url);
        }
        try {
          localStorage.setItem(KEY, next);
        } catch {
          // sin persistencia: el cambio vale para esta visita.
        }
      },
    }),
    [lang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
