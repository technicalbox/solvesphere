
"use client";

import { useEffect, useState } from "react";

const taglines = [
  "Turning challenges into solutions.",
  "Empowering communities to solve problems."
];

export function TypewriterEffect() {
    const [taglineIndex, setTaglineIndex] = useState(0);
    const [text, setText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentTagline = taglines[taglineIndex];
        let timeout: NodeJS.Timeout;

        if (isDeleting) {
            if (text.length > 0) {
                timeout = setTimeout(() => {
                    setText(t => t.slice(0, -1));
                }, 50); // Deleting speed
            } else {
                setIsDeleting(false);
                setTaglineIndex((prev) => (prev + 1) % taglines.length);
            }
        } else {
            if (text.length < currentTagline.length) {
                timeout = setTimeout(() => {
                    setText(t => currentTagline.slice(0, t.length + 1));
                }, 100); // Typing speed
            } else {
                timeout = setTimeout(() => {
                    setIsDeleting(true);
                }, 2000); // Pause before deleting
            }
        }

        return () => clearTimeout(timeout);
    }, [text, isDeleting, taglineIndex]);

    return (
        <p className="max-w-[700px] text-lg text-muted-foreground h-7">
            {text}
            <span className="animate-pulse">|</span>
        </p>
    );
}
