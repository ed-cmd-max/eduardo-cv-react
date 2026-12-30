import { useEffect, useRef, useState } from "react";
import { projects } from "../data/projects";
import { Icon } from "./Icons";

const englishNames = {
  "Bienestar emocional": "Emotional Wellbeing",
  "Logística e inventario": "Logistics & Inventory",
  "Farmacia CRUD": "Pharmacy CRUD",
  "Catálogo de películas": "Movie Catalog",
  "Plataforma web Iglesia": "Church Management Platform",
};
const nameOf = (project, language) => language === "en" ? englishNames[project.name] ?? project.name : project.name;

function ProjectVisual({ project, t, language }) {
  if (project.image && project.type === "mobile") {
    return <div className="project-visual mobile-screenshot">
      <div className="screenshot-phone"><img src={`${import.meta.env.BASE_URL}${project.image}`} alt={`${t.actual}: ${project.name}`} loading="lazy" /></div>
      <span className="visual-label">{t.actual}</span>
    </div>;
  }
  if (project.image) {
    return <div className="project-visual actual-visual">
      <img src={`${import.meta.env.BASE_URL}${project.image}`} alt={`${t.actual}: ${project.name}`} loading="lazy" />
      <span className="visual-label">{t.actual}</span>
    </div>;
  }
  const wellness = project.theme === "wellness";
  const eco = project.theme === "eco";
  if (wellness || eco) {
    return (
      <div className={`project-visual phone-visual ${wellness ? "wellness" : "eco"}`} aria-hidden="true">
        <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
        <div className="phone">
          <div className="phone-camera" />
          <div className="phone-heading">{wellness ? t.checkin : "EcoTrak"}</div>
          <div className="phone-title">{wellness ? t.today : t.ecoTitle}</div>
          {wellness ? <>
            <div className="moods">{["☀", "◡", "◉", "☁"].map((m, i) => <span key={m} className={i === 1 ? "chosen" : ""}>{m}</span>)}</div>
            <div className="phone-label">{t.mood}</div><div className="phone-bars"><i /><i /><i /></div>
            <div className="phone-label">{t.activity}</div><div className="phone-line" />
          </> : <>
            <div className="eco-ring"><span>◷</span></div>
            <div className="phone-label">{t.time}</div><div className="phone-bars"><i /><i /><i /><i /><i /><i /><i /></div>
          </>}
          <div className="phone-bottom"><i /><i /><i /></div>
        </div>
        <span className="visual-label">{t.illustration}</span>
      </div>
    );
  }
  return (
    <div className="project-visual diagram-visual" aria-hidden="true">
      <div className="diagram-window">
        <div className="diagram-bar"><i /><i /><i /></div>
        <div className="diagram-body"><Icon name={project.type === "cloud" ? "layers" : "code"} size={35} />
          <strong>{nameOf(project, language)}</strong><div className="diagram-lines"><i /><i /><i /></div>
        </div>
      </div>
      <span className="visual-label">{t.illustration}</span>
    </div>
  );
}

export function Projects({ t, language, onSelect }) {
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState(false);
  const filtered = filter === "all" ? projects : projects.filter(project => project.type === filter);
  const shown = filter === "all" && !expanded ? filtered.slice(0, 3) : filtered;
  return (
    <section className="section projects-section" id="proyectos">
      <div className="container">
        <div className="section-heading" data-reveal>
          <div><div className="eyebrow"><span />{t.selected}</div><h2>{t.projectTitle}</h2><p>{t.projectIntro}</p></div>
          <button className="text-button" type="button" onClick={() => { setFilter("all"); setExpanded(!expanded); }}
            aria-expanded={expanded}>{expanded ? t.less : t.more}<Icon name="arrow" size={18} /></button>
        </div>
        <div className="filters" aria-label={t.nav[1]}>
          {["all", "web", "mobile", "cloud"].map(value => <button key={value} type="button"
            aria-pressed={filter === value} onClick={() => { setFilter(value); setExpanded(false); }}>{t[value]}</button>)}
        </div>
        <div className="project-grid">
          {shown.map((project, index) => (
            <article className={`project-card ${index === 0 && filter === "all" ? "featured-card" : ""}`} key={project.name}>
              <ProjectVisual project={project} t={t} language={language} />
              <div className="project-content">
                <div className="project-category"><span className="category-dot" />{project[language][0]}</div>
                <h3>{nameOf(project, language)}</h3>
                <p>{project[language][1]}</p>
                <div className="tag-list">{project.tech.map(tech => <span key={tech}>{tech}</span>)}</div>
                <button className="project-link" type="button" onClick={() => onSelect(project)}>{t.detail}<Icon name="external" size={18} /></button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectDialog({ project, t, language, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    if (project && !ref.current.open) ref.current.showModal();
    if (!project && ref.current.open) ref.current.close();
  }, [project]);
  return (
    <dialog className="project-dialog" ref={ref} onClose={onClose} aria-labelledby="project-dialog-title"
      onClick={event => { if (event.target === event.currentTarget) ref.current.close(); }}>
      <button className="dialog-close" type="button" aria-label={t.close} onClick={() => ref.current.close()}><Icon name="close" /></button>
      {project && <div className="dialog-content">
        <div className="eyebrow"><span />{project[language][0]}</div>
        <h2 id="project-dialog-title">{nameOf(project, language)}</h2>
        <ProjectVisual project={project} t={t} language={language} />
        <p>{project[language][2]}</p>
        <div className="tag-list">{project.tech.map(tech => <span key={tech}>{tech}</span>)}</div>
        {project.url && <a className="button button-primary" href={project.url} target="_blank" rel="noopener noreferrer">{t.site}<Icon name="external" /></a>}
      </div>}
    </dialog>
  );
}
