"use client";

import Image from "next/image";

const images = [
    { src: "/assets/image-6.png", alt: "Product 1" },
    { src: "/assets/image-7.png", alt: "Product 2" },
    { src: "/assets/image3.png", alt: "Product 3" },
    { src: "/assets/image2.png", alt: "Product 4" },
    { src: "/assets/product.png", alt: "Product 5" },
    { src: "/assets/image1.png", alt: "Product 6" },
];

export default function VisualCreativity() {
    return (
        <section className="creativity-section py-5">
            <div className="container-custom">
                <h2 className="creativity-title text-center mb-5">
                    A Visual of Creativity
                </h2>

                <div className="creativity-grid">
                    {/* Column 1 */}
                    <div className="creativity-col">
                        <div className="creativity-card">
                            <Image src={images[0].src} alt={images[0].alt} width={400} height={600} className="creativity-img" />
                        </div>
                        <div className="creativity-card">
                            <Image src={images[3].src} alt={images[3].alt} width={400} height={600} className="creativity-img" />
                        </div>
                    </div>

                    {/* Column 2 (Offset) */}
                    <div className="creativity-col offset-col">
                        <div className="creativity-card">
                            <Image src={images[1].src} alt={images[1].alt} width={400} height={600} className="creativity-img" />
                        </div>
                        <div className="creativity-card">
                            <Image src={images[4].src} alt={images[4].alt} width={400} height={600} className="creativity-img" />
                        </div>
                    </div>

                    {/* Column 3 */}
                    <div className="creativity-col">
                        <div className="creativity-card">
                            <Image src={images[2].src} alt={images[2].alt} width={400} height={600} className="creativity-img" />
                        </div>
                        <div className="creativity-card">
                            <Image src={images[5].src} alt={images[5].alt} width={400} height={600} className="creativity-img" />
                        </div>
                    </div>
                </div>

                <div className="text-center mt-5">
                    <button className="see-more-btn">
                        See More <span className="btn-arrow">→</span>
                    </button>
                </div>
            </div>
        </section>
    );
}
