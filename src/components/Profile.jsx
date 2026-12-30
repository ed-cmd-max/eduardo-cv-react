import { skillGroups } from "../data/projects";
import { BrandIcon, Icon } from "./Icons";

export function Experience({ t }) {
  const jobs = [
    { date: t.present, role: t.mobileRole, company: "Novicompu - Novitec", context: t.location, focus: t.mobileFocus, details: t.mobileDetails, tags: ["Kotlin", "Jetpack Compose", "Material Design", "MVVM", "ViewModel", "Retrofit", "Google Maps API"] },
    { date: t.internship, role: t.fullRole, company: "SENIROP S.A.S.", context: t.internshipLabel, focus: t.fullFocus, details: t.fullDetails, tags: ["React", "Vite", "TypeScript", "Node.js", "Express", "PostgreSQL", "TypeORM", "JWT", "Zod"] },
  ];
  return (
    <section className="section experience-section" id="experiencia">
      <div className="container">
        <div className="section-heading experience-heading" data-reveal>
          <div className="eyebrow"><span />{t.experience}</div><h2>{t.experienceTitle}</h2><p>{t.experienceIntro}</p>
        </div>
        <div className="experience-timeline">
          {jobs.map((job, index) => <article className="experience-entry" key={job.company} data-reveal>
            <div className="experience-date"><span className="experience-dot" /><span>{job.date}</span></div>
            <div className="experience-card">
              <div className="experience-card-header">
                <div className="experience-icon"><Icon name={index === 0 ? "code" : "layers"} size={23} /></div>
                <div className="experience-title">
                  <div className="experience-company">{job.company}</div>
                  <h3>{job.role}</h3>
                  <div className="experience-context"><Icon name={index === 0 ? "pin" : "briefcase"} size={15} />{job.context}</div>
                </div>
                <span className="experience-number" aria-hidden="true">0{index + 1}</span>
              </div>
              <div className="experience-details">
                <h4>{t.responsibilities}</h4>
                <ul>{job.details.map(([title, text]) => <li key={title}><strong>{title}</strong><p>{text}</p></li>)}</ul>
              </div>
              <div className="experience-technologies">
                <div className="experience-focus"><Icon name="layers" size={16} />{job.focus}</div>
                <div className="tag-list">{job.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              </div>
            </div>
          </article>)}
        </div>
      </div>
    </section>
  );
}

export function Stack({ t }) {
  const brands = ["React", "Kotlin", "Node.js", "PostgreSQL", "Docker", "AWS"];
  return (
    <section className="section stack-section" id="stack">
      <div className="container">
        <div className="section-heading" data-reveal><div className="eyebrow"><span />{t.stack}</div><h2>{t.stackTitle}</h2><p>{t.stackIntro}</p></div>
        <div className="brand-grid">
          {brands.map(name => <div className="brand-tile" key={name}><BrandIcon name={name} /><strong>{name}</strong></div>)}
        </div>
        <div className="skill-grid">
          {skillGroups.map((skills, i) => <article className="skill-group" key={i}>
            <h3>{t.skillGroups[i]}</h3><p>{skills.join(" · ")}</p>
          </article>)}
        </div>
        <div className="education" data-reveal>
          <div className="education-icon"><Icon name="graduation" size={27} /></div>
          <div><div className="eyebrow"><span />{t.education}</div><h3>{t.degree}</h3>
            <p>{t.school} · 2024–2026</p><p>{t.highSchool} · {t.highSchoolName} · 2019–2022</p>
            <p>{t.certifications} · {t.certText}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact({ t }) {
  return (
    <section className="section contact-section" id="contacto">
      <div className="container">
        <div className="contact-panel" data-reveal>
          <div><div className="eyebrow"><span />{t.contact}</div><h2>{t.contactTitle}</h2><p>{t.contactText}</p></div>
          <div className="contact-actions">
            <a className="button button-primary" href="https://www.linkedin.com/in/eduardo-c%C3%A9spedes-3a2957323" target="_blank" rel="noopener noreferrer"><Icon name="linkedin" />LinkedIn</a>
            <a className="button button-secondary" href="https://github.com/ed-cmd-max" target="_blank" rel="noopener noreferrer"><Icon name="github" />GitHub</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer"><div className="container footer-inner">
      <span>© Eduardo Céspedes Endara</span>
      <div className="footer-links">
        <a href="https://github.com/ed-cmd-max" target="_blank" rel="noopener noreferrer"><Icon name="github" size={18} />GitHub</a>
        <a href="https://www.linkedin.com/in/eduardo-c%C3%A9spedes-3a2957323" target="_blank" rel="noopener noreferrer"><Icon name="linkedin" size={18} />LinkedIn</a>
      </div>
    </div></footer>
  );
}
