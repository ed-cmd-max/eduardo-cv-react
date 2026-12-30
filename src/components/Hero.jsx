import { Icon } from "./Icons";
import { projects } from "../data/projects";

export function Hero({ t }) {
  const base = import.meta.env.BASE_URL;
  return (
    <section className="hero-section" id="inicio">
      <div className="container">
        <div className="hero-layout">
          <div className="hero-copy">
            <div className="availability"><span className="status-dot" />{t.available}</div>
            <div className="eyebrow hero-eyebrow"><span />{t.role}</div>
            <h1>{t.headline} <em>{t.accent}</em></h1>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#proyectos">{t.projects}<Icon name="arrow" /></a>
              <a className="button button-secondary" href="#contacto"><Icon name="mail" />{t.contact}</a>
            </div>
            <div className="hero-location"><Icon name="pin" size={17} />{t.location}<i />{t.disciplines}</div>
          </div>
          <div className="portrait-card">
            <div className="portrait-grid" />
            <div className="portrait-rings"><i /><i /><i /></div>
            <div className="portrait-top"><span><Icon name="code" size={17} /> {t.profile}</span><span>EC / 01</span></div>
            <img src={`${base}profile-illustration.svg`} alt="" aria-hidden="true" />
            <div className="portrait-caption"><span className="caption-line" /><div><strong>Eduardo Céspedes</strong><small>{t.disciplines}</small></div></div>
          </div>
        </div>
        <div className="hero-facts">
          <div><strong>{String(projects.length).padStart(2, "0")}</strong><span>{t.nav[1]}</span></div>
          <div><strong>02</strong><span>{t.nav[2]}</span></div>
          <div><strong>03</strong><span>Full Stack / Backend / Mobile</span></div>
        </div>
      </div>
    </section>
  );
}
