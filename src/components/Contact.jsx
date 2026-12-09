import { profile } from "../data/content";

const cvUrl = `${import.meta.env.BASE_URL}Paschalis-Koukos-CV.pdf`;

export default function Contact({ t }) {
    return (
        <section id="contact" className="section contact">
            <h2 className="section-title">{t.contact.title}</h2>
            <p className="about-text">{t.contact.text}</p>
            <div className="actions">
                <a className="btn primary" href={`mailto:${profile.email}`}>{t.contact.email}</a>
                <a className="btn" href={cvUrl} target="_blank" rel="noreferrer">{t.hero.cv}</a>
                <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            </div>
        </section>
    );
}