import { useLayoutEffect } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Projects from "./Projects";
import About from "./About";
import Education from "./Education";
import Contact from "./Contact";
import BackToTop from "./BackToTop";

export default function Home({ t, lang, onToggleLang, theme, onToggleTheme }) {
    useLayoutEffect(() => {
        // Return to the exact scroll position after visiting a term page
        let saved = null;
        try {
            saved = sessionStorage.getItem("homeScroll");
        } catch {
            /* ignore */
        }
        setTimeout(() => {
            try {
                sessionStorage.removeItem("homeScroll");
            } catch {
                /* ignore */
            }
        }, 0);

        if (saved !== null) {
            window.scrollTo({ top: Number(saved), behavior: "instant" });
        } else {
            const id = window.location.hash.slice(1);
            if (id && !id.startsWith("/")) {
                document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
            }
        }

        // Reveal on scroll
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

    return (
        <>
            <Navbar
                t={t}
                lang={lang}
                onToggleLang={onToggleLang}
                theme={theme}
                onToggleTheme={onToggleTheme}
            />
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