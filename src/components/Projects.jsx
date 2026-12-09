import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { projectsMeta, profile } from "../data/content";
import Tag from "./Tag";

// Picks up src/assets/projects/<id>.(png|jpg|jpeg|webp) automatically
const imageFiles = import.meta.glob("../assets/projects/*.{png,jpg,jpeg,webp}", {
    eager: true,
    import: "default",
});
const images = Object.fromEntries(
    Object.entries(imageFiles).map(([path, url]) => [
        path.split("/").pop().replace(/\.[^.]+$/, ""),
        url,
    ])
);

export default function Projects({ t }) {
    const p = t.projects;
    const [open, setOpen] = useState(null);

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === "Escape" && setOpen(null);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    return (
        <section id="projects" className="section">
            <h2 className="section-title">{p.title}</h2>

            <div className="projects-list">
                {p.items.map((item) => {
                    const meta = projectsMeta[item.id];
                    const img = images[item.id];
                    const alt = item.imageAlt || item.title;

                    return (
                        <article className="card project" key={item.id}>
                            {img && (
                                <button
                                    type="button"
                                    className="project-media"
                                    onClick={() => setOpen({ src: img, alt })}
                                    aria-label={`${p.zoom}: ${item.title}`}
                                    title={p.zoom}
                                >
                                    <img src={img} alt={alt} loading="lazy" decoding="async" />
                                </button>
                            )}

                            <div className="project-body">
                                <div className="card-bar">
                                    <span /><span /><span />
                                    <em>~/{meta.github.split("/").pop()}</em>
                                </div>

                                <h3>{item.title}</h3>
                                <p>{item.description}</p>

                                {item.highlights && (
                                    <>
                                        <h4 className="project-sub">{p.highlightsTitle}</h4>
                                        <ul className="highlights">
                                            {item.highlights.map((h) => <li key={h}>{h}</li>)}
                                        </ul>
                                    </>
                                )}

                                <ul className="tags">
                                    {meta.tech.map((tech) => <Tag key={tech} name={tech} />)}
                                </ul>

                                <div className="links">
                                    <a href={meta.github} target="_blank" rel="noreferrer">{p.code}</a>
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>

            <a className="more-link" href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer">
                {p.more}
            </a>

            {open &&
                createPortal(
                    <div className="lightbox" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
                        <img src={open.src} alt={open.alt} />
                    </div>,
                    document.body
                )}
        </section>
    );
}