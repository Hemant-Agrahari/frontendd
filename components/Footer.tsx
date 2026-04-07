import Link from "next/link";

const NAV_LINKS = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Work", href: "/work" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
];

export default function Footer() {
    return (
        <footer className="w-100 text-white pt-5 pb-4" style={{ backgroundColor: "#000" }}>
            <div className="container-custom d-flex flex-column align-items-center">
                {/* Large Branding */}
                <div className="mb-5 text-center">
                    <h2 className="display-4 fw-bold" style={{ letterSpacing: "-0.05em" }}>
                        AIS INNOVATE
                    </h2>
                </div>

                {/* Navigation Links */}
                <nav className="mb-5">
                    <ul className="list-unstyled d-flex flex-wrap justify-content-center gap-4 m-0">
                        {NAV_LINKS.map((link) => (
                            <li key={link.name}>
                                <Link
                                    href={link.href}
                                    className="text-secondary text-decoration-none transition-colors"
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Copyright */}
                <div className="w-100 pt-4 border-top border-secondary text-center">
                    <p className="small text-secondary m-0">
                        Copyright © 2024 AIS Innovate. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
