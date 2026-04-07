"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const cardsData = [
    {
        id: "01",
        title: "Strategy",
        desc: "We build brand foundations through research-driven strategies, clear positioning, and impactful content planning tailored for long-term growth.",
    },
    {
        id: "02",
        title: "Branding",
        desc: "From logos to messaging, we craft distinctive identities that communicate your brand's story with clarity and creativity.",
    },
    {
        id: "03",
        title: "Experience Design",
        desc: "We design meaningful user experiences that blend usability, aesthetics, and functionality.",
    },
    {
        id: "04",
        title: "Content Creation",
        desc: "We produce engaging content—from scripts and animation to live-action and post-production—that brings your brand to life.",
    },
];

export default function StackedCards() {
    useEffect(() => {
        const cards = gsap.utils.toArray<HTMLElement>(".stacked-card");

        cards.forEach((card) => {
            gsap.fromTo(
                card,
                { y: 120 },
                {
                    y: 0,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: card,
                        start: "top 85%",
                        end: "top 40%",
                        scrub: true,
                    },
                }
            );
        });

        return () => ScrollTrigger.getAll().forEach((t) => t.kill());
    }, []);

    return (
        <div className="stacked-wrapper">
            {cardsData.map((card, index) => (
                <div
                    className="stacked-card"
                    key={index}
                    style={{
                        zIndex: index + 1,
                        top: `${100 + index * 40}px`,
                    }}
                >
                    {/* Header */}
                    <div className="stacked-card-header">
                        <span className="stacked-card-number">{card.id}</span>
                        <h2>{card.title}</h2>
                    </div>

                    {/* Body */}
                    <div className="stacked-card-body">
                        <p>{card.desc}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
