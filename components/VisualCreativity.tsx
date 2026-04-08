"use client";

import Image from "next/image";

const images = [
    { src: "/assets/image-6.png", alt: "Oil Box", width: 400, height: 550 },
    { src: "/assets/laptop.png", alt: "Laptop", width: 400, height: 350 },
    { src: "/assets/image-7.png", alt: "Cricket App", width: 400, height: 600 },
    { src: "/assets/Product-khari.png", alt: "Khari", width: 400, height: 450 },
    { src: "/assets/image3.png", alt: "Flavour Mustard", width: 400, height: 550 },
    { src: "/assets/image2.png", alt: "Monkey", width: 400, height: 500 },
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
                            <Image src={images[0].src} alt={images[0].alt} width={images[0].width} height={images[0].height} className="creativity-img" />
                        </div>
                        <div className="creativity-card">
                            <Image src={images[3].src} alt={images[3].alt} width={images[3].width} height={images[3].height} className="creativity-img" />
                        </div>
                    </div>

                    {/* Column 2 (Offset) */}
                    <div className="creativity-col offset-col">
                        <div className="creativity-card">
                            <Image src={images[1].src} alt={images[1].alt} width={images[1].width} height={images[1].height} className="creativity-img" />
                        </div>
                        <div className="creativity-card">
                            <Image src={images[4].src} alt={images[4].alt} width={images[4].width} height={images[4].height} className="creativity-img" />
                        </div>
                        <div className="text-center mt-3">
                            <button className="see-more-btn-red">
                                See More
                                <span className="arrow-circle ms-2" style={{ backgroundColor: 'transparent' }}>
                                    <Image
                                        src="/assets/arrow.png"
                                        alt="arrow"
                                        width={30}
                                        height={30}
                                        className="object-fit-contain"
                                    />
                                </span>
                            </button>
                        </div>
                    </div>

                    {/* Column 3 */}
                    <div className="creativity-col">
                        <div className="creativity-card">
                            <Image src={images[2].src} alt={images[2].alt} width={images[2].width} height={images[2].height} className="creativity-img" />
                        </div>
                        <div className="creativity-card">
                            <Image src={images[5].src} alt={images[5].alt} width={images[5].width} height={images[5].height} className="creativity-img" />
                        </div>
                    </div>
                </div>


            </div>
        </section>
    );
}
