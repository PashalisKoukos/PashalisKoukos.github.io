import { profile } from "../data/content";

const SunIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
);

const MoonIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
);

export default function Navbar({ t, lang, onToggle, theme, onToggleTheme }) {
    const themeLabel = lang === "en" ? "Switch light/dark theme" : "Εναλλαγή φωτεινού/σκούρου θέματος";

    return (
        <header className="navbar">
            <a href="#home" className="logo">{profile.name.split(" ")[0]}</a>
            <nav aria-label="Main">
                <a href="#projects">{t.nav.projects}</a>
                <a href="#about">{t.nav.about}</a>
                <a href="#education">{t.nav.education}</a>
                <a href="#contact">{t.nav.contact}</a>
                <button className="theme-btn" onClick={onToggleTheme} aria-label={themeLabel} title={themeLabel}>
                    {theme === "dark" ? <SunIcon /> : <MoonIcon />}
                </button>
                <button className="lang-btn" onClick={onToggle} aria-label="Change language">
                    {lang === "en" ? "ΕΛ" : "EN"}
                </button>
            </nav>
        </header>
    );
}