import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { content } from "./data/content";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Education from "./components/Education";
import Contact from "./components/Contact";
import BackToTop from "./components/BackToTop";

export default function App() {
    const progressRef = useRef(null);

    const [lang, setLang] = useState(() => {
        try {
            return localStorage.getItem("lang") || "en";
        } catch {
            return "en";
        }
    });

    const [theme, setTheme] = useState(() => {
        try {
            return localStorage.getItem("theme") === "light" ? "light" : "dark";
        } catch {
            return "dark";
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

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute("content", theme === "dark" ? "#0b0f19" : "#f6f7fb");
        try {
            localStorage.setItem("theme", theme);
        } catch {
            /* ignore */
        }
    }, [theme]);

    // Scroll progress bar (transform only, no layout/style recalculation)
    useEffect(() => {
        let ticking = false;
        const update = () => {
            const el = document.documentElement;
            const max = el.scrollHeight - el.clientHeight || 1;
            const ratio = Math.min(1, Math.max(0, el.scrollTop / max));
            if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${ratio})`;
            }
            ticking = false;
        };
        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        };
        update();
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
    const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

    return (
        <>
            <div className="progress" ref={progressRef} />
            <Navbar t={t} lang={lang} onToggle={toggleLang} theme={theme} onToggleTheme={toggleTheme} />
            <main>
                <Hero t={t} />
                <Projects t={t} />
                <About t={t} />
                <Education t={t} />
                <Contact t={t} />
            </main>
            <footer className="footer">{t.footer}</footer>
            <BackToTop label={lang === "en" ? "Back to top" : "Επιστροφή πάνω"} />
        </>
    );
}