import TypingText from "@/components/TypingText";
import RotatingBadge from "@/components/RotatingBadge";
import StackedCards from "@/components/StackedCards";
import VisualCreativity from "@/components/VisualCreativity";
import OurClient from "@/components/OurClient";

export default function Home() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-black text-white">
      {/* Hero Section */}
      <section className="py-5 d-flex flex-column align-items-center container-custom min-vh-100 justify-content-center">
        <TypingText />

        <div style={{ marginTop: "100px" }}>
          <RotatingBadge />
        </div>
      </section>

      {/* Stacked Cards Section */}
      <StackedCards />

      {/* Visual Creativity Section */}
      <VisualCreativity />

      {/* Our Client Section */}
      <OurClient />
    </div>
  );
}
