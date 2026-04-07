"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import MenuOverlay from "./MenuOverlay";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Disable body scroll when menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
    }, [isMenuOpen]);

    return (
        <>
            <header className="fixed-top bg-transparent py-4" style={{ zIndex: 2000 }}>
                <div className="container-custom d-flex align-items-center justify-content-between">
                    <Link
                        href="/"
                        className="position-relative d-inline-block"
                        style={{ width: "80px", height: "40px" }}
                    >
                        <Image
                            src="/assets/ais-logo.png"
                            alt="AIS Logo"
                            fill
                            className="object-fit-contain"
                            priority
                        />
                    </Link>

                    <button
                        onClick={() => setIsMenuOpen(true)}
                        style={{
                            width: "32px",
                            height: "20px",
                            background: "transparent",
                            border: "none",
                            padding: 0,
                            cursor: "pointer",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                            zIndex: 1000
                        }}
                        aria-label="Open Menu"
                    >
                        <div style={{ height: "2px", background: "white", width: "100%" }}></div>
                        <div style={{ height: "2px", background: "white", width: "100%" }}></div>
                    </button>
                </div>
            </header>

            <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
        </>
    );
}
