"use client";

import React from "react";
import Image from "next/image";

const ContactPage = () => {
    return (
        <div className="bg-black text-white min-vh-100 d-flex flex-column" style={{ paddingTop: '133px' }}>
            {/* Header Section */}
            <section className="contact-header pb-5 text-center">
                <div className="container-custom">
                    <h1 className="contact-us-heading">CONTACT US</h1>
                </div>
            </section>

            {/* Main Content Split Section */}
            <section className="contact-main flex-grow-1 py-5">
                <div className="container-custom">
                    <div className="row align-items-center">
                        {/* Left Column: Logo */}
                        <div className="col-lg-6 text-center text-lg-start mb-5 mb-lg-0">
                            <div className="contact-logo-container px-4">
                                <Image
                                    src="/assets/contact-us-logo.png"
                                    alt="AIS Logo Branding"
                                    width={500}
                                    height={500}
                                    className="img-fluid contact-branding-logo"
                                    priority
                                />
                            </div>
                        </div>

                        {/* Right Column: Form */}
                        <div className="col-lg-6 px-lg-5">
                            <div className="contact-form-container">
                                <h2 className="contact-subheading mb-5">Send Us a Message</h2>
                                <form className="contact-form">
                                    <div className="row g-4 mb-4">
                                        <div className="col-md-6">
                                            <div className="form-floating-custom">
                                                <input type="text" placeholder="Your Full Name" className="contact-input" />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-floating-custom">
                                                <input type="email" placeholder="Your Email Address" className="contact-input" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row g-4 mb-4">
                                        <div className="col-md-6">
                                            <div className="form-floating-custom">
                                                <input type="text" placeholder="Your Phone Number" className="contact-input" />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-floating-custom">
                                                <input type="text" placeholder="Subject" className="contact-input" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mb-5">
                                        <div className="form-floating-custom">
                                            <textarea placeholder="Write Your Message here..." className="contact-input contact-textarea" rows={4}></textarea>
                                        </div>
                                    </div>
                                    <div className="text-end text-lg-start">
                                        <button type="button" className="send-msg-btn">
                                            Send Message
                                            <span className="arrow-circle ms-2" style={{ backgroundColor: 'transparent' }}>
                                                <Image
                                                    src="/assets/single-arrow.png"
                                                    alt="arrow"
                                                    width={30}
                                                    height={30}
                                                    className="object-fit-contain"
                                                />
                                            </span>
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bottom Info Bar */}
            <section className="contact-info-bar py-5 border-top border-secondary">
                <div className="container-custom">
                    <div className="row text-center text-md-start">
                        <div className="col-md-4 mb-4 mb-md-0 d-flex flex-column border-end border-secondary border-opacity-25 px-5 contact-info-col">
                            <span className="contact-info-label mb-2">Email</span>
                            <span className="info-value fw-bold">+91 98989 98989</span>
                        </div>
                        <div className="col-md-4 mb-4 mb-md-0 d-flex flex-column border-end border-secondary border-opacity-25 px-5 contact-info-col">
                            <span className="contact-info-label mb-2">Address</span>
                            <span className="info-value fw-semibold" style={{ fontSize: '0.9rem' }}>
                                B-707, Mondeal Square, PrahladNagar - SG Highway, Ahmedabad, Gujarat 380015
                            </span>
                        </div>
                        <div className="col-md-4 d-flex flex-column px-5 contact-info-col">
                            <span className="contact-info-label mb-2">Phone No.</span>
                            <span className="info-value fw-bold">+91 98989 98989</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ContactPage;
