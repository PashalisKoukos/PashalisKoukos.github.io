import { projectsMeta, profile } from "../data/content";

export default function Projects({ t }) {
    return (
        <section id="projects" className="section">
            <h2 className="section-title">{t.projects.title}</h2>
            <div className="grid">
                {t.projects.items.map((p) => {
                    const meta = projectsMeta[p.id];
                    return (
                        <article className="card" key={p.id}>
                            <div className="card-bar">
                                <span /><span /><span />
                                <em>~/{meta.github.split("/").pop()}</em>
                            </div>
                            <h3>{p.title}</h3>
                            <p>{p.description}</p>
                            <ul className="tags">
                                {meta.tech.map((tech) => <li key={tech}>{tech}</li>)}
                            </ul>
                            <div className="links">
                                <a href={meta.github} target="_blank" rel="noreferrer">{t.projects.code}</a>
                            </div>
                        </article>
                    );
                })}
            </div>
            <a className="more-link" href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer">
                {t.projects.more}
            </a>
        </section>
    );
}