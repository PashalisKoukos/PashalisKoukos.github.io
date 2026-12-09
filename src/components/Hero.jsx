import { profile } from "../data/content";
import photo from "../assets/profile.png";
import Typing from "./Typing";

const cvUrl = `${import.meta.env.BASE_URL}Paschalis-Koukos-CV.pdf`;

export default function Hero({ t }) {
    return (
        <section id="home" className="hero">
            <div className="hero-text">
                <p className="eyebrow">{t.hero.greeting}</p>
                <h1>{profile.name}</h1>
                <h2>{t.hero.title}</h2>
                <p className="typing-line">
                    <span className="prompt">&gt;</span>
                    <Typing words={t.hero.roles} />
                </p>
                <p className="tagline">{t.hero.tagline}</p>
                <div className="actions">
                    <a className="btn primary" href="#projects">{t.hero.cta}</a>
                    <a className="btn" href={cvUrl} target="_blank" rel="noreferrer">{t.hero.cv}</a>
                    <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
                    <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                </div>
            </div>

            <div className="hero-photo">
                <div className="photo-ring">
                    <img src={photo} alt={`Portrait of ${profile.name}`} />
                </div>
            </div>
        </section>
    );
}