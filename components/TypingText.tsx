"use client";

import { TypeAnimation } from "react-type-animation";

export default function TypingText() {
    return (
        <h1 className="typing-heading">
            <TypeAnimation
                sequence={[
                    "I'm Innovate",
                    1500,
                    "I'm Create",
                    1500,
                    "I'm Design",
                    1500,
                    "I'm Build",
                    1500,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="typing-dynamic"
                style={{ display: 'inline-block', color: 'white' }}
            />

            {/* The cursor is handled by the library by default, but we can customize it in CSS if needed */}
        </h1>
    );
}