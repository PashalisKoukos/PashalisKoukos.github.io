import { terms, slugify } from "../data/terms";

export default function Tag({ name }) {
    const slug = slugify(name);

    if (!terms[slug]) return <li>{name}</li>;

    const remember = () => {
        try {
            sessionStorage.setItem("homeScroll", String(window.scrollY));
        } catch {
            /* ignore */
        }
    };

    return (
        <li className="linked">
            <a href={`#/tech/${slug}`} onClick={remember}>{name}</a>
        </li>
    );
}