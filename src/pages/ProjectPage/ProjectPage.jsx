import { useEffect } from "react";
import { Link, useParams } from "react-router";
import { useLang, useT, tx } from "../../i18n/text.js";
import { projectBySlug, projects } from "../../data/projects.js";
import NotFound from "../NotFound.jsx";
import SplitText from "../../components/ui/SplitText.jsx";
import Reveal from "../../components/ui/Reveal.jsx";
import BrowserFrame from "../../components/ui/BrowserFrame.jsx";
import Picture from "../../components/ui/Picture.jsx";
import Diagram from "../../components/ui/Diagram.jsx";
import Colophon from "../../sections/Colophon/Colophon.jsx";
import LangToggle from "../../components/nav/LangToggle.jsx";
import Gallery from "./Gallery.jsx";
import BeforeAfter from "./BeforeAfter.jsx";
import TechSheet from "./TechSheet.jsx";
import "./ProjectPage.css";

// Fuera del motor de escenas: la barra de progreso se alimenta del scroll normal.
function useDocumentProgress() {
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--scroll-progress", max > 0 ? (window.scrollY / max).toFixed(4) : "0");
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      root.style.removeProperty("--scroll-progress");
    };
  }, []);
}

/** Reportaje de un proyecto: lectura normal, sin escenas. */
export default function ProjectPage() {
  const { slug } = useParams();
  const project = projectBySlug(slug);
  useDocumentProgress();
  if (!project) return <NotFound />;
  return <Report key={project.slug} project={project} />;
}

function Report({ project: p }) {
  const t = useT().project;
  const lang = useLang();
  const i = projects.indexOf(p);
  const number = String(i + 1).padStart(2, "0");
  const next = projects[(i + 1) % projects.length];
  const features = tx(p.features, lang) || [];
  const cover = p.diag ? (
    <Diagram name={p.diag} />
  ) : (
    <Picture src={p.imgs[0]} alt={t.mainShot(p.title)} sizes="(max-width: 1100px) 92vw, 1100px" loading="eager" />
  );

  return (
    <div className="report">
      <title>{`${p.title} · Celeste Aguilar`}</title>
      <LangToggle className="lang-toggle--floating" />
      <Link className="report__back" to="/#proyectos">
        {t.back}
      </Link>

      <section className="report__open" data-tone="ink">
        <div className="wrap">
          <div className="report__kick">
            <span>
              {p.work ? t.workCase : t.report} {number}
            </span>
            <span>{tx(p.product, lang)}</span>
            <span>{p.year}</span>
          </div>
          <SplitText as="h1" className="report__title wonk">
            {p.title}
          </SplitText>
          <Reveal as="p" i={1} className="report__stand">
            {tx(p.focus, lang)}.
          </Reveal>
          <div className="report__fig">
            <BrowserFrame>{cover}</BrowserFrame>
          </div>
        </div>
      </section>

      <section className="report__art" data-tone="paper">
        <div className="wrap report__grid">
          <article className="report__body">
            <p className="report__drop">{tx(p.desc, lang)}</p>
            <blockquote className="report__pull">
              {tx(p.challenge, lang)}
              <small>{t.challenge}</small>
            </blockquote>

            <SplitText className="report__h2 wonk">{t.does}</SplitText>
            <ol className="report__does">
              {features.map((f, k) => (
                <Reveal as="li" key={k} i={k}>
                  <b>0{k + 1}</b>
                  {f}
                </Reveal>
              ))}
            </ol>

            {p.ba && (
              <>
                <SplitText className="report__h2 wonk">{t.beforeAfter}</SplitText>
                <BeforeAfter project={p} />
              </>
            )}

            {p.diag ? (
              <figure className="report__figure">
                <BrowserFrame>
                  <Diagram name={p.diag} />
                </BrowserFrame>
                <figcaption>
                  <b>{t.fig(1)}</b> — {t.diagramCaption}
                </figcaption>
              </figure>
            ) : (
              p.imgs.length > 0 && (
                <>
                  <SplitText className="report__h2 wonk">{t.gallery}</SplitText>
                  <Gallery project={p} />
                </>
              )
            )}
          </article>
          <TechSheet project={p} number={number} />
        </div>
      </section>

      <section className="report__next" data-tone="ink">
        <div className="wrap">
          <Link className="report__next-link" to={`/proyectos/${next.slug}`}>
            <small>{t.next}</small>
            <SplitText as="strong" className="wonk">{`${next.title} →`}</SplitText>
          </Link>
        </div>
      </section>

      <Colophon />
    </div>
  );
}
