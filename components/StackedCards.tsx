"use client";

import { useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const cardsData = [
    {
        id: "01",
        label: "Brand Building",
        title: "Brand Building",
        image: "/assets/product.png",
        heading: "Strategic Brand Identity",
        desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
        bgColor: "#E4E4E4",
        textColor: "#1E1E1E",
    },

    {
        id: "02",
        label: "Packaging",
        title: "Packaging",
        image: "/assets/product.png",
        heading: "Innovative Packaging Design",
        desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
        bgColor: "#E4E4E4",
        textColor: "#1E1E1E",
    },
    {
        id: "03",
        label: "360 view",
        title: "360 view",
        image: "/assets/image1.png",
        heading: "Immersive 360° Experiences",
        desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
        bgColor: "#E4E4E4",
        textColor: "#1E1E1E",
    },
    {
        id: "04",
        label: "Brochuer/Menu",
        title: "Brochuer/Menu",
        image: "/assets/product.png",
        heading: "Creative Print Solutions",
        desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
        bgColor: "#E4E4E4",
        textColor: "#1E1E1E",
    },
    {
        id: "05",
        label: "UI UX",
        title: "UI UX",
        image: "/assets/image1.png",
        heading: "User-Centric Digital Design",
        desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
        bgColor: "#E4E4E4",
        textColor: "#1E1E1E",
    },
    {
        id: "06",
        label: "Event",
        title: "Event",
        image: "/assets/product.png",
        heading: "Memorable Event Experiences",
        desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
        bgColor: "#E4E4E4",
        textColor: "#1E1E1E",
    },
    {
        id: "07",
        label: "Outdoor/ Print",
        title: "Outdoor/ Print",
        image: "/assets/image1.png",
        heading: "Impactful Outdoor Advertising",
        desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
        bgColor: "#E4E4E4",
        textColor: "#1E1E1E",
    },
    {
        id: "08",
        label: "Social Media",
        title: "Social Media",
        image: "/assets/product.png",
        heading: "Engaging Social Presence",
        desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
        bgColor: "#E31E24",
        textColor: "#ffffff",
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
        <div className="container-custom">
            {cardsData.map((card, index) => (
                <div
                    className="stacked-card"
                    key={index}
                    style={{
                        position: "sticky",
                        top: `${index * 78}px`,
                        backgroundColor: card.bgColor,
                        color: card.textColor,
                        zIndex: index + 1,
                    }}
                >
                    <div className="stacked-card-inner">
                        {/* Label Pill */}
                        <div className="stacked-card-label">
                            <span className="stacked-pill">{card.label}</span>
                        </div>

                        {/* Large Title */}
                        <h2 className="stacked-card-title">{card.title}</h2>

                        {/* Content: Image + Text */}
                        <div className="stacked-card-content">
                            <div className="stacked-card-image">
                                <Image
                                    src={card.image}
                                    alt={card.title}
                                    width={420}
                                    height={350}
                                    className="stacked-img"
                                />
                            </div>
                            <div className="stacked-card-info">
                                <h3 className="stacked-card-heading">{card.heading}</h3>
                                <p className="stacked-card-desc">{card.desc}</p>
                                <a href="/innovative-work" className="stacked-card-link">
                                    SEE MORE <span className="stacked-arrow">⟶</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
