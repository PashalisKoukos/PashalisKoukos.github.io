import { useEffect } from "react";
import { content, projectsMeta } from "../data/content";
import { terms, termUi, slugify } from "../data/terms";
import Controls from "./Controls";

export default function TermPage({ slug, lang, onToggleLang, theme, onToggleTheme }) {
    const ui = termUi[lang];
    const term = terms[slug];

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
    }, [slug]);

    useEffect(() => {
        if (!term) return;
        const previous = document.title;
        document.title = `${term.name} | Paschalis Koukos`;
        return () => {
            document.title = previous;
        };
    }, [term]);

    const goBack = () => {
        let saved = null;
        try {
            saved = sessionStorage.getItem("homeScroll");
        } catch {
            /* ignore */
        }
        if (saved !== null && window.history.length > 1) {
            window.history.back();
        } else {
            window.location.hash = "#projects";
        }
    };

    return (
        <div className="term-page">
            <header className="term-top">
                <button type="button" className="btn back-btn" onClick={goBack}>
                    ← {ui.back}
                </button>
                <div className="term-controls">
                    <Controls lang={lang} onToggleLang={onToggleLang} theme={theme} onToggleTheme={onToggleTheme} />
                </div>
            </header>

            <article className="term">
                {term ? (
                    <>
                        <p className="eyebrow">{ui.label}</p>
                        <h1>{term.name}</h1>
                        <p className="term-text">{term[lang]}</p>
                    </>
                ) : (
                    <>
                        <h1>{ui.notFound}</h1>
                        <p className="term-text">{ui.notFoundText}</p>
                    </>
                )}
            </article>
        </div>
    );
}
