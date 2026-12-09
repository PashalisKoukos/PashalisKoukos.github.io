import { profile } from "../data/content";

export default function Navbar({ t, lang, onToggle }) {
    return (
        <header className="navbar">
            <a href="#home" className="logo">{profile.name.split(" ")[0]}</a>
            <nav>
                <a href="#projects">{t.nav.projects}</a>
                <a href="#about">{t.nav.about}</a>
                <a href="#contact">{t.nav.contact}</a>
                <button className="lang-btn" onClick={onToggle} aria-label="Change language">
                    {lang === "en" ? "ΕΛ" : "EN"}
                </button>
            </nav>
        </header>
    );
}