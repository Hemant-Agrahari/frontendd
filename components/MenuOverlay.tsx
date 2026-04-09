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
        <div className={`menu-overlay ${isOpen ? "is-open" : ""}`}>
            {/* Top Bar inside overlay */}
            <div className="menu-header d-flex justify-content-between align-items-center container-custom py-3">
                <Link href="/" onClick={onClose} className="position-relative d-inline-block menu-logo-wrapper">
                    <Image
                        src="/assets/ais-logo.png"
                        alt="AIS Logo"
                        fill
                        sizes="80px"
                        className="object-fit-contain"
                        priority
                    />
                </Link>
                <div className="position-relative d-flex align-items-center">
                    <button
                        onClick={onClose}
                        className="btn p-0 close-btn menu-close-wrapper"
                    >
                        <Image
                            src="/assets/cross-icons.png"
                            alt="Close"
                            fill
                            sizes="32px"
                            className="object-fit-contain"
                        />
                    </button>
                    {/* Star near close button (lower-left diagonal) */}
                    <div className="star-icon star-diagonal-right">
                        <Image src="/assets/star.png" alt="Star" width={36} height={36} />
                    </div>
                </div>
            </div>

            {/* Main Menu Content */}
            <div className="menu-body container-custom d-flex align-items-center h-100 py-5">
                <div className="row w-100">
                    {/* Left Column: Branding */}
                    <div className="col-lg-6 position-relative d-flex flex-column justify-content-center mb-5 mb-lg-0">
                        <h2 className="menu-title">Hello<br />there</h2>
                        <p className="menu-desc menu-desc-text">
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                            Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s
                        </p>


                        {/* Bottom-left Red Star */}
                        <div className="star-icon star-bottom-left">
                            <Image src="/assets/star.png" alt="Star" width={40} height={40} />
                        </div>
                    </div>

                    {/* Right Column: Navigation */}
                    <div className="col-lg-6 d-flex flex-column justify-content-center align-items-lg-start">
                        <nav className="menu-nav">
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
                                <span className="nav-text">Work</span>
                            </Link>
                            <Link href="/about" onClick={onClose} className="nav-item">
                                <span className="nav-number">04</span>
                                <span className="nav-text">About Us</span>
                            </Link>
                            <Link href="/contact" onClick={onClose} className="nav-item">
                                <span className="nav-number">05</span>
                                <span className="nav-text">Contact Us</span>
                            </Link>
                        </nav>
                        {/* Star specifically for mobile, positioned below Contact Us */}
                        <div className="star-icon star-mobile-nav d-lg-none">
                            <Image src="/assets/star.png" alt="Star" width={30} height={30} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Socials */}
            <div className="menu-footer container-custom pb-4 text-secondary">
                <div className="d-flex flex-wrap gap-3 gap-md-4 small fw-medium">
                    <a href="#" className="text-reset text-decoration-none hover-white">LinkedIn</a>
                    <a href="#" className="text-reset text-decoration-none hover-white">Instagram</a>
                    <a href="#" className="text-reset text-decoration-none hover-white">Facebook</a>
                </div>
            </div>
        </div>
    );
};

export default MenuOverlay;
