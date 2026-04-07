import Image from "next/image";
import Link from "next/link";

export default function Header() {
    return (
        <header className="fixed-top bg-transparent py-3">
            <div className="container-custom d-flex align-items-center justify-content-between">
                <Link href="/" className="position-relative d-inline-block" style={{ width: "80px", height: "40px" }}>
                    <Image
                        src="/assets/ais-logo.png"
                        alt="AIS Logo"
                        fill
                        className="object-fit-contain"
                        priority
                    />
                </Link>

                <button className="btn focus-ring position-relative p-0" style={{ width: "32px", height: "32px" }} aria-label="Menu">
                    <Image
                        src="/assets/humbager.png"
                        alt="Menu"
                        fill
                        className="object-fit-contain"
                    />
                </button>
            </div>
        </header>
    );
}
