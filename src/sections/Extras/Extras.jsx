import { useLang, useT, tx } from "../../i18n/text.js";
import { extras } from "../../data/extras.js";
import Picture from "../../components/ui/Picture.jsx";
import ClipPlayer from "../../components/ui/ClipPlayer.jsx";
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
              style={{ "--r": x.rot, "--up": x.up }}
            >
              <span className="tape" aria-hidden="true" />
              <div className="pc__ph">
                {x.clip ? (
                  <ClipPlayer src={x.clip.src} poster={x.clip.poster} label={tx(x.title, lang)} />
                ) : (
                  <Picture
                    src={x.img}
                    alt={tx(x.alt, lang)}
                    sizes="(max-width: 760px) 46vw, 380px"
                  />
                )}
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
