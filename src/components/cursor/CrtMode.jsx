import { useEffect } from "react";
import { toggleCrt } from "./crt.js";
import "./CrtMode.css";

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

/** Capa ámbar + código Konami para activarla (también desde el colofón). */
export default function CrtMode() {
  useEffect(() => {
    let k = 0;
    const onKey = (e) => {
      k = e.key === KONAMI[k] ? k + 1 : e.key === KONAMI[0] ? 1 : 0;
      if (k === KONAMI.length) {
        toggleCrt();
        k = 0;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return <div className="crt-layer" aria-hidden="true" />;
}
