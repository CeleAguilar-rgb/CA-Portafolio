import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { useReducedMotion } from "motion/react";
import { useGoToScene } from "../../engine/hooks.js";
import { useLang, useSetLang, useT } from "../../i18n/text.js";
import { projects } from "../../data/projects.js";
import "./Terminal.css";

// Palabra (en cualquier idioma) → escena.
const SCENES = {
  sobre: "sobre",
  about: "sobre",
  herramientas: "herramientas",
  tools: "herramientas",
  proyectos: "proyectos",
  projects: "proyectos",
  extras: "extras",
  contacto: "contacto",
  contact: "contacto",
};
const SEE = ["ver", "see", "open"];

/**
 * Terminal viva de la portada: escribe una presentación y luego acepta comandos
 * (help, whoami, sobre…, ver <proyecto>, clear, miau).
 */
export default function Terminal() {
  const t = useT().terminal;
  const reduced = useReducedMotion();
  const goTo = useGoToScene();
  const lang = useLang();
  const setLang = useSetLang();
  const navigate = useNavigate();
  const [lines, setLines] = useState([]); // { text, kind, typing }
  const [ready, setReady] = useState(false);
  const scrRef = useRef(null);
  const inputRef = useRef(null);
  const nextId = useRef(0);

  // Presentación escrita letra por letra.
  useEffect(() => {
    let cancelled = false;
    const timers = [];
    const wait = (ms) => new Promise((r) => timers.push(setTimeout(r, ms)));

    async function run() {
      setLines([]);
      setReady(false);
      if (!reduced) await wait(900);
      for (const [text, kind] of t.intro) {
        if (cancelled) return;
        const id = nextId.current++;
        if (reduced) {
          setLines((ls) => [...ls, { id, text, kind }]);
          continue;
        }
        setLines((ls) => [...ls, { id, text: "", kind, typing: true }]);
        for (let i = 1; i <= text.length; i++) {
          await wait(kind === "c" ? 50 : 26);
          if (cancelled) return;
          setLines((ls) => ls.map((l) => (l.id === id ? { ...l, text: text.slice(0, i) } : l)));
        }
        setLines((ls) => ls.map((l) => (l.id === id ? { ...l, typing: false } : l)));
        await wait(kind === "c" ? 160 : 360);
      }
      if (!cancelled) setReady(true);
    }
    run();
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [t, reduced]);

  useEffect(() => {
    const scr = scrRef.current;
    if (scr) scr.scrollTop = scr.scrollHeight;
  }, [lines]);

  const print = (...entries) =>
    setLines((ls) => [...ls, ...entries.map(([text, kind]) => ({ id: nextId.current++, text, kind }))]);

  function run(raw) {
    const v = raw.trim().toLowerCase();
    if (!v) return;
    const [cmd, arg] = v.split(/\s+/);
    const echo = [`> ${v}`, "c"];

    if (cmd === "clear") return setLines([]);
    if (cmd === "help") return print(echo, [t.help, "o"]);
    if (cmd === "whoami") return print(echo, [t.whoami, "o"]);
    if (cmd === "miau") return print(echo, [t.miau, "o"]);
    if (cmd === "lang") {
      const next = arg === "es" || arg === "en" ? arg : lang === "es" ? "en" : "es";
      setLang(next);
      return;
    }
    if (SCENES[cmd]) {
      print(echo, [`${t.opening} ${cmd}`, "o"]);
      setTimeout(() => goTo(SCENES[cmd]), 300);
      return;
    }
    if (SEE.includes(cmd)) {
      const p = projects.find((x) => x.slug === arg || x.slug.split("-")[0] === arg);
      if (p) {
        print(echo, [`${t.opening} ${p.title}`, "o"]);
        setTimeout(() => navigate(`/proyectos/${p.slug}`), 300);
      } else print(echo, [t.seeHint, "h"]);
      return;
    }
    print(echo, [t.unknown(cmd), "h"]);
  }

  return (
    <div className="term">
      <div className="term__top">
        <i />
        <i />
        <i />
        <span>{t.prompt}</span>
      </div>
      <div
        className="term__screen"
        ref={scrRef}
        onClick={() => ready && inputRef.current?.focus({ preventScroll: true })}
      >
        <div aria-live="polite">
          {lines.map((l) => (
            <p key={l.id} className={`term__${l.kind}${l.typing ? " term__caret" : ""}`}>
              {l.text}
            </p>
          ))}
        </div>
        {ready && (
          <form
            className="term__form"
            autoComplete="off"
            onSubmit={(e) => {
              e.preventDefault();
              run(inputRef.current.value);
              inputRef.current.value = "";
            }}
          >
            <label htmlFor="term-in">&gt;</label>
            <input id="term-in" ref={inputRef} spellCheck="false" aria-label={t.inputLabel} />
          </form>
        )}
      </div>
    </div>
  );
}
