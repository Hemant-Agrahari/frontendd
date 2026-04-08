"use client";

import { useState, useEffect } from "react";

const WORDS = ["I'm Innovate", "I'm Create", "I'm Design", "I'm Build"];

export default function TypingText() {
    const [wordIndex, setWordIndex] = useState(0);
    const [text, setText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentWord = WORDS[wordIndex];
        let timeout: NodeJS.Timeout;

        if (!isDeleting) {
            // Typing
            if (text.length < currentWord.length) {
                timeout = setTimeout(() => {
                    setText(currentWord.slice(0, text.length + 1));
                }, 120);
            } else {
                // Pause before deleting
                timeout = setTimeout(() => setIsDeleting(true), 1500);
            }
        } else {
            // Deleting
            if (text.length > 0) {
                timeout = setTimeout(() => {
                    setText(currentWord.slice(0, text.length - 1));
                }, 60);
            } else {
                timeout = setTimeout(() => {
                    setIsDeleting(false);
                    setWordIndex((prev) => (prev + 1) % WORDS.length);
                }, 500);
            }
        }


        return () => clearTimeout(timeout);
    }, [text, isDeleting, wordIndex]);

    return (
        <h1 className="typing-heading">
            <span className="typing-dynamic">{text}</span>
            <span className="typing-cursor">|</span>
        </h1>
    );
}

