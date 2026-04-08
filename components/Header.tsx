"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import MenuOverlay from "./MenuOverlay";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();

    // Handle scroll for sticky header background
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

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
            <header
                className={`fixed-top py-4 transition-all duration-300 ${isScrolled ? 'bg-black' : 'bg-transparent'} ${(pathname === '/innovative-work' || pathname === '/shree-maruti') ? 'border-bottom border-secondary border-opacity-25' : ''}`}
                style={{ zIndex: 2000, transition: 'background-color 0.3s ease' }}
            >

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
                            sizes="80px"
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
                            sizes="32px"
                            className="object-fit-contain"
                        />
                    </button>
                </div>
            </header>

            <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
        </>
    );
}
