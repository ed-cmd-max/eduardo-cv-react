import { useEffect, useState } from "react";
import { Icon } from "./Icons";

const ids = ["inicio", "proyectos", "experiencia", "stack", "contacto"];

export function Header({ t, language, setLanguage }) {
  const [active, setActive] = useState("inicio");
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const update = () => {
      const visible = ids.map(id => ({ id, top: document.getElementById(id)?.getBoundingClientRect().top ?? Infinity }))
        .filter(item => item.top <= 150).sort((a, b) => a.top - b.top);
      setActive(visible.at(-1)?.id ?? "inicio");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return (
    <header className="site-header">
      <div className="header-inner container">
        <a className="identity" href="#inicio" onClick={() => setMenu(false)} aria-label="Eduardo Céspedes">
          <span className="identity-mark">EC<span>.</span></span>
          <span className="identity-name">Eduardo Céspedes<small>{t.role}</small></span>
        </a>
        <nav className={menu ? "main-nav open" : "main-nav"} aria-label={t.menu}>
          {ids.map((id, index) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}
            className={active === id ? "current" : ""} aria-current={active === id ? "location" : undefined}>{t.nav[index]}</a>)}
        </nav>
        <div className="header-controls">
          <div className="language" role="group" aria-label={t.language}>
            {["es", "en"].map(lang => <button key={lang} type="button" onClick={() => setLanguage(lang)}
              aria-pressed={language === lang}>{lang.toUpperCase()}</button>)}
          </div>
          <button className="menu-toggle" type="button" onClick={() => setMenu(!menu)}
            aria-label={t.menu} aria-expanded={menu}><Icon name={menu ? "close" : "menu"} /></button>
        </div>
      </div>
    </header>
  );
}
