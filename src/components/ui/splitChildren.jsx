import { Children, cloneElement, isValidElement } from "react";

// Pseudoaleatorio estable por índice: el mismo carácter recibe siempre el mismo valor.
export function seeded(n) {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/** Texto plano de unos children (para aria-label). */
export function plainText(children) {
  let out = "";
  Children.forEach(children, (c) => {
    if (typeof c === "string" || typeof c === "number") out += c;
    else if (isValidElement(c)) out += plainText(c.props.children);
  });
  return out;
}

/**
 * Parte los textos de unos children en palabras (.wd) y caracteres (charClass),
 * respetando elementos como <em>. Cada carácter recibe --c (orden) y --rz (giro inicial);
 * cada palabra recibe --w (orden).
 */
export function splitChildren(children, charClass) {
  const counter = { c: 0, w: 0 };

  const walk = (nodes) =>
    Children.map(nodes, (node) => {
      if (typeof node === "string" || typeof node === "number") {
        return String(node)
          .split(/( +)/)
          .filter(Boolean)
          .map((word) => {
            if (/^ +$/.test(word)) return " ";
            const w = counter.w++;
            return (
              <span key={`w${w}`} className="wd" style={{ "--w": w }}>
                {[...word].map((ch) => {
                  const c = counter.c++;
                  const rz = Math.round(seeded(c + 1) * 80 - 40);
                  return (
                    <span key={c} className={charClass} data-c={c} style={{ "--c": c, "--rz": `${rz}deg` }}>
                      {ch}
                    </span>
                  );
                })}
              </span>
            );
          });
      }
      if (isValidElement(node) && node.props.children != null) {
        return cloneElement(node, undefined, walk(node.props.children));
      }
      return node;
    });

  return walk(children);
}
