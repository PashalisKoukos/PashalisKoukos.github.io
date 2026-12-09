import { useEffect, useState } from "react";

export default function Typing({ words }) {
    const [index, setIndex] = useState(0);
    const [text, setText] = useState("");
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const word = words[index % words.length];
        const delay = deleting ? 40 : text === word ? 1500 : 80;

        const id = setTimeout(() => {
            if (!deleting && text === word) {
                setDeleting(true);
            } else if (deleting && text === "") {
                setDeleting(false);
                setIndex(index + 1);
            } else {
                setText(word.slice(0, text.length + (deleting ? -1 : 1)));
            }
        }, delay);

        return () => clearTimeout(id);
    }, [text, deleting, index, words]);

    return (
        <span>
      {text}
            <span className="cursor">▌</span>
    </span>
    );
}