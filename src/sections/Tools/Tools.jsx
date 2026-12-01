import { useRef, useState } from "react";
import { Link } from "react-router";
import { useLang, useT, tx } from "../../i18n/text.js";
import { toolGroups } from "../../data/tools.js";
import SplitText from "../../components/ui/SplitText.jsx";
import ToolChip from "../../components/ui/ToolChip.jsx";
import "./Tools.css";

export default function Tools() {
  const t = useT().tools;
  const lang = useLang();
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const g = toolGroups[active];

  const select = (i, focus) => {
    setActive(i);
    if (focus) tabRefs.current[i]?.focus();
  };

  const onKey = (e, i) => {
    const n = toolGroups.length;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      select((i + 1) % n, true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      select((i + n - 1) % n, true);
    }
  };

  return (
    <div className="section tools">
      <div className="wrap scene-fade">
        <SplitText className="sh wonk">{t.title}</SplitText>

        <div className="tools__tabs" role="tablist" aria-label={t.areas}>
          {toolGroups.map((grp, i) => (
            <button
              key={grp.key}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tools-tab-${grp.key}`}
              aria-selected={i === active}
              aria-controls="tools-panel"
              tabIndex={i === active ? 0 : -1}
              className="tools__tab"
              onClick={() => select(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              {tx(grp.tab, lang)}
            </button>
          ))}
        </div>

        {/* key: al cambiar de pestaña se vuelve a montar y los elementos entran escalonados. */}
        <div key={g.key} id="tools-panel" className="tools__panel" role="tabpanel" aria-labelledby={`tools-tab-${g.key}`}>
          <div>
            <p className="tools__desc pop">{tx(g.desc, lang)}</p>
            <p className="tools__lbl">{t.where}</p>
            <div className="tools__where">
              {g.where.map(([to, name, note], k) => {
                const content = (
                  <>
                    {name} <span>{tx(note, lang)} →</span>
                  </>
                );
                const style = { "--i": k + 3 };
                return to.startsWith("/") ? (
                  <Link key={to} to={to} className="pop" style={style}>
                    {content}
                  </Link>
                ) : (
                  <a key={to} href={to} className="pop" style={style}>
                    {content}
                  </a>
                );
              })}
            </div>
          </div>
          <div>
            <p className="tools__lbl">{t.tools}</p>
            <div className="tools__chips">
              {g.tools.map(([name, tip], k) => (
                <ToolChip key={name} name={name} tip={tx(tip, lang)} className="pop" style={{ "--i": k }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
