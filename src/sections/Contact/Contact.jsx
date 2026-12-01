import { useT } from "../../i18n/text.js";
import { site } from "../../data/site.js";
import SplitText from "../../components/ui/SplitText.jsx";
import Reveal from "../../components/ui/Reveal.jsx";
import Button from "../../components/ui/Button.jsx";
import "./Contact.css";

export default function Contact() {
  const t = useT().contact;

  return (
    <div className="section contact">
      <div className="wrap scene-fade">
        <SplitText className="contact__title wonk">{t.title}</SplitText>
        <Reveal as="p" i={1}>
          {t.text}
        </Reveal>
        <Reveal i={2} className="btn-row contact__btns">
          <Button href={`mailto:${site.email}`} solid magnetic>
            {t.write}
          </Button>
          <Button href={site.github} magnetic>
            GitHub
          </Button>
          <Button href={site.linkedin} magnetic>
            LinkedIn
          </Button>
          {site.cv && (
            <Button href={site.cv} magnetic download>
              {t.cv}
            </Button>
          )}
        </Reveal>
      </div>
    </div>
  );
}
