"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const TABS = [
    "Brand Building",
    "Packaging",
    "Brochuer/Menu",
    "UI UX",
    "Event",
    "Outdoor/ Print",
    "Social Media",
    "360 view",
];

const WORK_ITEMS = [
    { id: 1, title: "GULAB OIL", category: "Packaging", image: "/assets/product.png" },
    { id: 2, title: "BRAND IDENTITY", category: "Brand Building", image: "/assets/image1.png" },
    { id: 3, title: "GULAB OIL", category: "Packaging", image: "/assets/product.png" },
    { id: 4, title: "GULAB OIL", category: "Packaging", image: "/assets/product.png" },
    { id: 5, title: "GULAB OIL", category: "Packaging", image: "/assets/product.png" },
    { id: 6, title: "GULAB OIL", category: "Packaging", image: "/assets/product.png" },
];

const InnovativeWork = () => {
    const [activeTab, setActiveTab] = useState("Packaging");

    return (
        <section id="innovative-work" className="innovative-section bg-black text-white py-5">
            <div className="container-custom">
                {/* Header content */}
                <div className="text-center mb-5">
                    <h2 className="innovative-heading">OUR<br />INNOVATIVE WORK</h2>
                    <p className="description-text mx-auto" style={{ maxWidth: '700px' }}>
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                        Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s
                    </p>

                </div>

                {/* Tabs */}
                <div className="d-flex justify-content-center mb-5">
                    <div className="tabs-container d-flex flex-wrap justify-content-center gap-2">
                        {TABS.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`tab-pill ${activeTab === tab ? "active" : ""}`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grid */}
                <div className="row g-4 mb-5">
                    {WORK_ITEMS.map((item) => (
                        <div key={item.id} className="col-md-4">
                            <Link href="/shree-maruti" className="text-decoration-none">
                                <div className="work-card">
                                    <div className="work-card-img-wrapper">
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                            className="work-card-img"
                                        />
                                        {/* Hover Overlay */}
                                        <div className="work-card-overlay">
                                            <div className="overlay-content text-center">
                                                <h4 className="work-overlay-title">{item.title}</h4>
                                                <Image
                                                    src="/assets/red-arrow.png"
                                                    alt="View Work"
                                                    width={56}
                                                    height={56}
                                                    className="mx-auto mb-2 d-block"
                                                />
                                                <p className="work-overlay-sub">See Our Work</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>

                {/* Bottom Button */}
                <div className="text-center">
                    <button className="see-more-btn-red">
                        See More
                        <span className="arrow-circle ms-2" style={{ backgroundColor: 'transparent' }}>
                            <Image
                                src="/assets/arrow.png"
                                alt="arrow"
                                width={30}
                                height={30}
                                className="object-fit-contain"
                            />
                        </span>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default InnovativeWork;
