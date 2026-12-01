import { useLang, useT, tx } from "../../i18n/text.js";
import { experience } from "../../data/experience.js";
import { images } from "../../data/images.js";
import SplitText from "../../components/ui/SplitText.jsx";
import Reveal from "../../components/ui/Reveal.jsx";
import Picture from "../../components/ui/Picture.jsx";
import "./About.css";

export default function About() {
  const t = useT().about;
  const lang = useLang();

  return (
    <div className="section about">
      <div className="wrap scene-fade">
        <div className="about__grid">
          <Reveal as="figure" className="polaroid">
            <span className="tape" aria-hidden="true" />
            <Picture src={images.portrait} alt={t.portraitAlt} sizes="(max-width: 640px) 190px, 420px" />
            <figcaption>{t.portraitCaption}</figcaption>
          </Reveal>

          <div>
            <SplitText className="sh wonk">{t.title}</SplitText>
            <p className="about__big">
              {t.big.map((line, i) => (
                <Reveal as="span" key={i} i={i}>
                  {line}
                </Reveal>
              ))}
            </p>
            <Reveal as="p" i={3} className="about__bio">
              {t.bio}
            </Reveal>
            <ul className="about__exp">
              {experience.map((e, i) => (
                <Reveal as="li" key={i} i={Math.max(0, i - 1)}>
                  <time>{tx(e.period, lang)}</time>
                  <div>
                    <b>{tx(e.title, lang)}</b>
                    <span>{tx(e.desc, lang)}</span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
