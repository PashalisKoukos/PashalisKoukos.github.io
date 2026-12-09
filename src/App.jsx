import { useEffect, useLayoutEffect, useState } from "react";
import { content } from "./data/content";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("lang") || "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("lang", lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  // Scroll progress bar
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight || 1;
      el.style.setProperty("--progress", `${(el.scrollTop / max) * 100}%`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reveal on scroll
  useLayoutEffect(() => {
    const items = document.querySelectorAll(".section, .card, .hero-photo");
    items.forEach((el) => el.classList.add("reveal"));

    const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
    );

    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const t = content[lang];
  const toggleLang = () => setLang(lang === "en" ? "el" : "en");

  return (
      <>
        <div className="progress" />
        <Navbar t={t} lang={lang} onToggle={toggleLang} />
        <main>
          <Hero t={t} />
          <Projects t={t} />
          <About t={t} />
          <Contact t={t} />
        </main>
        <footer className="footer">{t.footer}</footer>
      </>
  );
}