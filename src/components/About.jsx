import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { skillGroups } from "../data/content";
import Tag from "./Tag";
import englishCert from "../assets/certs/goethe-c1.jpg"; // the files are named the other way around
import germanCert from "../assets/certs/proficiency.jpg";

const certificates = [
    { id: "english", img: englishCert, title: "Certificate of Proficiency", lang: "English" },
    { id: "german", img: germanCert, title: "Goethe-Zertifikat C1", lang: "Deutsch" },
];

export default function About({ t }) {
    const a = t.about;
    const [open, setOpen] = useState(null);

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === "Escape" && setOpen(null);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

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
                            {list.map((s) => <Tag key={s} name={s} />)}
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

            <div className="certs">
                {certificates.map((c) => (
                    <button
                        type="button"
                        className="cert"
                        key={c.id}
                        onClick={() => setOpen(c)}
                        aria-label={`${c.title} (${c.lang})`}
                    >
                        <img src={c.img} alt={c.title} loading="lazy" />
                        <span className="cert-title">{c.title}</span>
                        <small>{c.lang}</small>
                    </button>
                ))}
            </div>

            {open &&
                createPortal(
                    <div className="lightbox" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
                        <img src={open.img} alt={open.title} />
                    </div>,
                    document.body
                )}
        </section>
    );
}