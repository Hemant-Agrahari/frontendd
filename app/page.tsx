import TypingText from "@/components/TypingText";
import RotatingBadge from "@/components/RotatingBadge";
import StackedCards from "@/components/StackedCards";

export default function Home() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-black text-white">
      {/* Hero Section */}
      <section className="py-5 d-flex flex-column align-items-center">
        <TypingText />

        <RotatingBadge />
      </section>

      {/* Stacked Cards Section */}
      <StackedCards />
    </div>
  );
}
