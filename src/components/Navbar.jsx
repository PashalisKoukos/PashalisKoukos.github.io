import { profile } from "../data/content";
import Controls from "./Controls";

export default function Navbar({ t, lang, onToggleLang, theme, onToggleTheme }) {
    return (
        <header className="navbar">
            <a href="#home" className="logo">{profile.name.split(" ")[0]}</a>
            <nav aria-label="Main">
                <a href="#projects">{t.nav.projects}</a>
                <a href="#about">{t.nav.about}</a>
                <a href="#education">{t.nav.education}</a>
                <a href="#contact">{t.nav.contact}</a>
                <Controls lang={lang} onToggleLang={onToggleLang} theme={theme} onToggleTheme={onToggleTheme} />
            </nav>
        </header>
    );
}