"use client";

import { useState, useEffect } from "react";

// const WORDS = ["HI IM INNOVATE"]; 
const WORDS = ["HI I\u2019M INNOVATE"];
const TYPING_SPEED = 100;
const PAUSE_FULL = 2000;
const PAUSE_EMPTY = 300;

export default function TypingText() {
    const [wordIndex, setWordIndex] = useState(0);
    const [currentText, setCurrentText] = useState("");
    const [mode, setMode] = useState<"typing" | "pauseFull" | "pauseEmpty">("typing");

    useEffect(() => {
        let timeoutId: NodeJS.Timeout;

        if (mode === "typing") {
            if (currentText.length < WORDS[wordIndex].length) {
                timeoutId = setTimeout(() => {
                    setCurrentText(WORDS[wordIndex].slice(0, currentText.length + 1));
                }, TYPING_SPEED);
            } else {
                setMode("pauseFull");
            }
        } else if (mode === "pauseFull") {
            timeoutId = setTimeout(() => {
                setCurrentText("");
                setMode("pauseEmpty");
            }, PAUSE_FULL);
        } else if (mode === "pauseEmpty") {
            timeoutId = setTimeout(() => {
                setWordIndex((prev) => (prev + 1) % WORDS.length);
                setMode("typing");
            }, PAUSE_EMPTY);
        }

        return () => clearTimeout(timeoutId);
    }, [currentText, mode, wordIndex]);

    return (
        <h1 className="typing-heading d-flex align-items-center justify-content-center flex-wrap">
            {/* <span style={{ whiteSpace: 'pre' }}>HI I&apos;M </span> */}
            <span
                className="typing-dynamic"
                style={{
                    display: 'inline-block',
                    color: 'white',
                    minWidth: '50px',
                    borderRight: '4px solid white',
                    paddingRight: '5px',
                    lineHeight: '1.2'
                }}
            >
                {currentText}
            </span>
        </h1>
    );
}