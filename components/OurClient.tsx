"use client";

import React from "react";
import Image from "next/image";
import Marquee from "react-fast-marquee";

const CLIENTS = [
    { name: "Vodafone", logo: "/logos/vodafone.png" },
    { name: "WhiteHat Jr", logo: "/logos/white-hat.png" },
    { name: "Gulab", logo: "/logos/gulab.png" },
    { name: "TCS", logo: "/logos/tcs.png" },
    { name: "Unilever", logo: "/logos/unilever.png" },
    { name: "Shree Maruti", logo: "/logos/shree-maruti.png" },
    { name: "DHL", logo: "/logos/DHL.png" },
    { name: "Nestle", logo: "/logos/nestle.png" },
    { name: "Emar", logo: "/logos/emar.png" },
    { name: "Deloitte", logo: "/logos/deloitte.png" },
    { name: "L&T", logo: "/logos/LT.png" },
    { name: "Fujitsu", logo: "/logos/FUjitsu.png" },
    { name: "mask-group", logo: "/logos/mask-group.png" },
    { name: "parle-agro", logo: "/logos/parle-agro.png" },
    { name: "shree-maruti", logo: "/logos/shree-maruti.png" },
    { name: "hyatt", logo: "/logos/hyatt.png" },
];

const OurClient = () => {
    return (
        <section className="our-client-section bg-black py-4">
            <div className="container-custom text-center">
                <h2 className="text-white fw-medium mb-5">Our Client</h2>
                <div className="marquee-wrapper">
                    <Marquee
                        gradient={false}
                        speed={50}
                        pauseOnHover={true}
                        autoFill={true}
                        className="d-flex align-items-center"
                    >
                        {CLIENTS.map((client, index) => (
                            <div key={index} className="client-logo-wrapper mx-4">
                                <Image
                                    src={client.logo}
                                    alt={client.name}
                                    width={0}
                                    height={0}
                                    sizes="100vw"
                                    unoptimized
                                    className="client-logo-img"
                                    style={{ width: 'auto', height: '40px' }}
                                />
                            </div>
                        ))}
                    </Marquee>
                </div>
            </div>
        </section>
    );
};

export default OurClient;
