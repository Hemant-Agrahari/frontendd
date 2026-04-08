"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Work", href: "/work" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
];

export default function Footer() {
    const pathname = usePathname();

    return (
        <footer className="w-100 text-white pt-5 pb-4" style={{ backgroundColor: "#000" }}>
            <div className="container-custom d-flex flex-column align-items-center">
                {/* Large Branding */}
                <div className="mb-5 text-center">
                    <h2 className="footer-logo-text">
                        AIS INNOVATE
                    </h2>
                </div>

                {/* Navigation Links */}
                <nav className="mb-5">
                    <ul className="list-unstyled d-flex flex-wrap justify-content-center gap-4 m-0">
                        {NAV_LINKS.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className={`footer-nav-link ${isActive ? "footer-nav-active" : ""}`}
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                {/* Copyright */}
                <div className="w-100 pt-4 border-top border-secondary text-center">
                    <p className="footer-copyright">
                        Copyright © {new Date().getFullYear()} Ais Innovate. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
