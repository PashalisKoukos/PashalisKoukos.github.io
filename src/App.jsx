import { useEffect, useRef, useState } from "react";
import { content } from "./data/content";
import Home from "./components/Home";
import TermPage from "./components/TermPage";

const parseRoute = () => {
    const m = window.location.hash.match(/^#\/tech\/([a-z0-9-]+)\/?$/);
    return m ? m[1] : null;
};

export default function App() {
    const progressRef = useRef(null);
    const [termSlug, setTermSlug] = useState(parseRoute);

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
        const onHash = () => setTermSlug(parseRoute());
        window.addEventListener("hashchange", onHash);
        return () => window.removeEventListener("hashchange", onHash);
    }, []);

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
    }, [termSlug]);

    const toggleLang = () => setLang(lang === "en" ? "el" : "en");
    const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

    return (
        <>
            <div className="progress" ref={progressRef} />
            {termSlug ? (
                <TermPage
                    slug={termSlug}
                    lang={lang}
                    onToggleLang={toggleLang}
                    theme={theme}
                    onToggleTheme={toggleTheme}
                />
            ) : (
                <Home
                    t={content[lang]}
                    lang={lang}
                    onToggleLang={toggleLang}
                    theme={theme}
                    onToggleTheme={toggleTheme}
                />
            )}
        </>
    );
}