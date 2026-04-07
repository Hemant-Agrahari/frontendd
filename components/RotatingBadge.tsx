"use client";

import Image from "next/image";

export default function RotatingBadge() {
    const text = "100% Skilled in Design • ";
    const characters = text.split("");

    return (
        <div className="rotating-badge-wrapper">
            <div className="rotating-badge">
                {/* Rotating text */}
                <div className="rotating-text">
                    {characters.map((char, i) => (
                        <span
                            key={i}
                            className="rotating-char"
                            style={{
                                transform: `rotate(${(360 / characters.length) * i}deg)`,
                            }}
                        >
                            {char}
                        </span>
                    ))}
                </div>

                {/* Center star icon */}
                <div className="badge-center">
                    <Image
                        src="/assets/star1.png"
                        alt="Star"
                        className="badge-star"
                        width={50}
                        height={50}
                    />
                </div>
            </div>
        </div>
    );
}
