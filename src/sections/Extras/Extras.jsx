import { useLang, useT, tx } from "../../i18n/text.js";
import { extras } from "../../data/extras.js";
import SplitText from "../../components/ui/SplitText.jsx";
import Reveal from "../../components/ui/Reveal.jsx";
import "./Extras.css";

export default function Extras() {
  const t = useT().extras;
  const lang = useLang();

  return (
    <div className="section extras">
      <div className="wrap scene-fade">
        <SplitText className="sh wonk">{t.title}</SplitText>
        <p className="ssub">{t.sub}</p>
        <div className="collage">
          {extras.map((x, i) => (
            <Reveal
              as="figure"
              key={i}
              i={i}
              className="pc"
              style={{ "--r": x.rot, gridColumn: x.col, gridRow: x.row }}
            >
              <span className="tape" aria-hidden="true" />
              <div className="pc__ph" style={{ "--bg": x.bg, "--fg": x.fg }}>
                {tx(x.word, lang)}
              </div>
              <figcaption>
                {tx(x.title, lang)}
                <small>{tx(x.note, lang)}</small>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
