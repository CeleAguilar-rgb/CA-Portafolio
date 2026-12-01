import { useLang, useT, tx } from "../../i18n/text.js";
import { ToolIcon } from "../../components/ui/ToolChip.jsx";
import Button from "../../components/ui/Button.jsx";

/** Ficha técnica (sticky en escritorio, arriba del texto en celular). */
export default function TechSheet({ project, number }) {
  const t = useT().project;
  const lang = useLang();
  const links = [
    project.link && (
      <Button key="demo" href={project.link} solid>
        {t.demo}
      </Button>
    ),
    project.repo && (
      <Button key="repo" href={project.repo}>
        {t.repo}
      </Button>
    ),
  ].filter(Boolean);

  return (
    <aside className="ficha" data-tone="paper">
      <h3>
        <span>{t.sheet}</span>
        <span>{t.number(number)}</span>
      </h3>
      <dl>
        <dt>{t.product}</dt>
        <dd>{tx(project.product, lang)}</dd>
        <dt>{t.role}</dt>
        <dd>{tx(project.role, lang)}</dd>
        <dt>{t.year}</dt>
        <dd>{project.year}</dd>
        <dt>{t.stack}</dt>
        <dd className="ficha__tags">
          {project.tech.map((name) => (
            <span key={name}>
              <ToolIcon name={name} />
              {name}
            </span>
          ))}
        </dd>
      </dl>
      <div className="ficha__links">{links.length ? links : <p>{project.work ? t.internal : t.soon}</p>}</div>
    </aside>
  );
}
