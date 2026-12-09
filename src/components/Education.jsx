export default function Education({ t }) {
    const e = t.education;
    return (
        <section id="education" className="section">
            <h2 className="section-title">{e.title}</h2>

            <div className="edu-card">
                <div className="edu-head">
                    <div>
                        <h3>{e.degree}</h3>
                        <p className="edu-school">{e.school}</p>
                    </div>
                    <span className="edu-status">{e.status}</span>
                </div>
                <p className="edu-note">{e.note}</p>

                <h4 className="edu-sub">{e.coursesTitle}</h4>
                <ul className="tags">
                    {e.courses.map((c) => <li key={c}>{c}</li>)}
                </ul>
            </div>
        </section>
    );
}