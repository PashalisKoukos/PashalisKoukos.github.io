import { skillGroups } from "../data/content";

export default function About({ t }) {
    const a = t.about;
    return (
        <section id="about" className="section">
            <h2 className="section-title">{a.title}</h2>
            {a.paragraphs.map((text, i) => (
                <p className="about-text" key={i}>{text}</p>
            ))}

            <h3 className="subtitle">{a.skillsTitle}</h3>
            <div className="skill-groups">
                {Object.entries(skillGroups).map(([key, list]) => (
                    <div key={key}>
                        <h4>{a.groups[key]}</h4>
                        <ul className="tags">
                            {list.map((s) => <li key={s}>{s}</li>)}
                        </ul>
                    </div>
                ))}
            </div>

            <h3 className="subtitle">{a.languagesTitle}</h3>
            <ul className="languages">
                {a.languages.map((l) => (
                    <li key={l.name}><strong>{l.name}</strong> <span>{l.level}</span></li>
                ))}
            </ul>
        </section>
    );
}