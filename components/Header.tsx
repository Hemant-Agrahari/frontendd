"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import MenuOverlay from "./MenuOverlay";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();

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
            <header className={`fixed-top bg-transparent py-4 ${(pathname === '/innovative-work' || pathname === '/shree-maruti') ? 'border-bottom border-secondary border-opacity-25' : ''}`} style={{ zIndex: 2000 }}>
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
                            height: "32px",
                            background: "transparent",
                            border: "none",
                            padding: 0,
                            cursor: "pointer",
                            position: "relative",
                            zIndex: 1000
                        }}
                        aria-label="Open Menu"
                    >
                        <Image
                            src="/assets/humbager.png"
                            alt="Menu Icon"
                            fill
                            className="object-fit-contain"
                        />
                    </button>
                </div>
            </header>

            <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
        </>
    );
}
