"use client";

import React from "react";
import Image from "next/image";

const ShreeMarutiPage = () => {
    return (
        <div className="bg-black min-vh-100 text-white py-5">
            <div className="container-custom">
                {/* Header Section */}
                <div className="text-center mb-5">
                    <h1 className="display-2 fw-bold mb-3 tracking-tighter">SHREE MARUTI</h1>
                    <h3 className="fw-medium mb-4" style={{ fontSize: '1.5rem', opacity: 0.9 }}>Branding</h3>
                    <p className="description-text mx-auto" style={{ maxWidth: '800px', opacity: 0.7 }}>
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                        Lorem Ipsum has been the industry's standard dummy text ever since the 1500s
                    </p>
                </div>

                {/* Project Image Grid */}
                <div className="project-grid mt-5">
                    {/* Main Top Image */}
                    <div className="project-grid-item full-width mb-4">
                        <div className="project-img-wrapper large-case">
                            <Image
                                src="/assets/maruti-1.png"
                                alt="Shree Maruti Branding 1"
                                fill
                                className="project-img-detail"
                                priority
                            />
                        </div>
                    </div>

                    {/* Bottom Side-by-Side Images */}
                    <div className="row g-4">
                        <div className="col-md-6">
                            <div className="project-img-wrapper side-case">
                                <Image
                                    src="/assets/maruti2.png"
                                    alt="Shree Maruti Branding 2"
                                    fill
                                    className="project-img-detail"
                                />
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="project-img-wrapper side-case">
                                <Image
                                    src="/assets/maruti3.png"
                                    alt="Shree Maruti Branding 3"
                                    fill
                                    className="project-img-detail"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShreeMarutiPage;
