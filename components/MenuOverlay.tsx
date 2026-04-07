"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface MenuOverlayProps {
    isOpen: boolean;
    onClose: () => void;
}

const MenuOverlay: React.FC<MenuOverlayProps> = ({ isOpen, onClose }) => {
    return (
        <div
            className={`menu-overlay ${isOpen ? "is-open" : ""}`}
            style={{
                display: 'flex',
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: 100001,
                transition: 'opacity 0.4s ease, visibility 0.4s ease, transform 0.4s ease',
                opacity: isOpen ? 1 : 0,
                visibility: isOpen ? 'visible' : 'hidden',
                pointerEvents: isOpen ? 'auto' : 'none',
                backgroundColor: '#000',
                color: '#fff',
                flexDirection: 'column',
                transform: isOpen ? 'translateY(0)' : 'translateY(-30px)'
            }}
        >
            {/* Top Bar inside overlay */}
            <div className="menu-header d-flex justify-content-between align-items-center container-custom py-3">
                <Link href="/" onClick={onClose} className="position-relative d-inline-block" style={{ width: "80px", height: "40px" }}>
                    <Image
                        src="/assets/ais-logo.png"
                        alt="AIS Logo"
                        fill
                        className="object-fit-contain"
                    />
                </Link>
                <button onClick={onClose} className="btn p-0 close-btn" style={{ width: "32px", height: "32px" }}>
                    <Image
                        src="/assets/cross-icons.png"
                        alt="Close"
                        fill
                        className="object-fit-contain"
                    />
                </button>
            </div>

            {/* Main Menu Content */}
            <div className="menu-body container-custom d-flex align-items-center h-100 py-5">
                <div className="row w-100">
                    {/* Left Column: Branding */}
                    <div className="col-lg-6 position-relative d-flex flex-column justify-content-center mb-5 mb-lg-0">
                        <h2 className="menu-title display-1 fw-bold mb-4">Hello<br />there</h2>
                        <p className="menu-desc text-secondary" style={{ maxWidth: '400px' }}>
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s
                        </p>

                        {/* Red Stars */}
                        <div className="star-icon star-top-right">
                            <Image src="/assets/star.png" alt="Star" width={40} height={40} />
                        </div>
                        <div className="star-icon star-bottom-left">
                            <Image src="/assets/star.png" alt="Star" width={40} height={40} />
                        </div>
                    </div>

                    {/* Right Column: Navigation */}
                    <div className="col-lg-6 d-flex flex-column justify-content-center align-items-lg-end">
                        <nav className="menu-nav text-lg-end">
                            <Link href="/" onClick={onClose} className="nav-item">
                                <span className="nav-number">01</span>
                                <span className="nav-text">Home</span>
                            </Link>
                            <Link href="/innovative-work" onClick={onClose} className="nav-item">
                                <span className="nav-number">02</span>
                                <span className="nav-text">Services</span>
                            </Link>
                            <Link href="/innovative-work" onClick={onClose} className="nav-item">
                                <span className="nav-number">03</span>
                                <span className="nav-text">About Us</span>
                            </Link>
                            <Link href="/contact" onClick={onClose} className="nav-item">
                                <span className="nav-number">04</span>
                                <span className="nav-text">Contact Us</span>
                            </Link>
                        </nav>
                    </div>
                </div>
            </div>

            {/* Footer Socials */}
            <div className="menu-footer container-custom pb-4 text-secondary">
                <div className="d-flex gap-4 small fw-medium">
                    <a href="#" className="text-reset text-decoration-none hover-white">LinkedIn</a>
                    <a href="#" className="text-reset text-decoration-none hover-white">Instagram</a>
                    <a href="#" className="text-reset text-decoration-none hover-white">Facebook</a>
                </div>
            </div>
        </div>
    );
};

export default MenuOverlay;
