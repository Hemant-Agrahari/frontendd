import TypingText from "@/components/TypingText";
import RotatingBadge from "@/components/RotatingBadge";
import StackedCards from "@/components/StackedCards";
import VisualCreativity from "@/components/VisualCreativity";

export default function Home() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-black text-white">
      {/* Hero Section */}
      <section className="py-5 d-flex flex-column align-items-center container-custom">
        <TypingText />

        <RotatingBadge />
      </section>

      {/* Stacked Cards Section */}
      <StackedCards />

      {/* Visual Creativity Section */}
      <VisualCreativity />
    </div>
  );
}
