import { useEffect, useState } from "react";
import { copy } from "./content";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Projects, ProjectDialog } from "./components/Projects";
import { Experience, Stack, Contact, Footer } from "./components/Profile";

export function App() {
  const [language, setLanguage] = useState(() => {
    try { return localStorage.getItem("cv-language") === "en" ? "en" : "es"; }
    catch { return "es"; }
  });
  const [selected, setSelected] = useState(null);
  const t = copy[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = language === "es" ? "Eduardo Céspedes | Desarrollador de software" : "Eduardo Céspedes | Software Developer";
    try { localStorage.setItem("cv-language", language); } catch { /* Storage may be disabled. */ }
  }, [language]);

  useEffect(() => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const elements = [...document.querySelectorAll("[data-reveal]")];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("reveal-pending");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    elements.forEach(element => {
      if (element.getBoundingClientRect().top > innerHeight) {
        element.classList.add("reveal-pending");
        observer.observe(element);
      }
    });
    return () => {
      observer.disconnect();
      elements.forEach(element => element.classList.remove("reveal-pending"));
    };
  }, []);

  return (
    <>
      <Header t={t} language={language} setLanguage={setLanguage} />
      <main>
        <Hero t={t} />
        <Projects t={t} language={language} onSelect={setSelected} />
        <Experience t={t} />
        <Stack t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
      <ProjectDialog project={selected} t={t} language={language} onClose={() => setSelected(null)} />
    </>
  );
}
