import { toolIcons, toolMonos } from "../../data/toolIcons.js";
import "./ToolChip.css";

/** Ícono de la herramienta, o un monograma de 2 letras si no hay. */
export function ToolIcon({ name }) {
  const Icon = toolIcons[name];
  return (
    <span className="tool-icon" aria-hidden="true">
      {Icon ? <Icon /> : <span className="tool-icon__mono">{toolMonos[name] ?? name.replace(/[^A-Za-z]/g, "").slice(0, 2)}</span>}
    </span>
  );
}

/** Píldora con ícono y nombre. tip: texto del globo al pasar el mouse. */
export default function ToolChip({ name, tip, className = "", style }) {
  return (
    <span className={`tool-chip ${className}`.trim()} data-tip={tip || undefined} style={style}>
      <ToolIcon name={name} />
      {name}
    </span>
  );
}
