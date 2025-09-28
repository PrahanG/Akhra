import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#F5F2EC" }}
    >
      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(178,95,76,0.6), rgba(91,61,47,0.3))",
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <h1
          className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          style={{ color: "#5B3D2F" }}
        >
          Discover{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #B25F4C, #5B3D2F)",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            Jharkhand's
          </span>
          <br />
          Hidden Treasures
        </h1>

        <p
          className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed"
          style={{ color: "#333333" }}
        >
          Experience eco & cultural tourism like never before with AI-powered
          itineraries, AR previews, and authentic local connections in the heart
          of tribal India.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button
            size="lg"
            className="flex items-center justify-center px-6 py-3 rounded-full"
            style={{ backgroundColor: "#B25F4C", color: "#FFFFFF" }}
            onClick={() => navigate("/destinations")}
          >
            <MapPin className="w-5 h-5 mr-2" />
            Explore Destinations
          </Button>
          <Button
            size="lg"
            className="px-6 py-3 rounded-full"
            style={{ backgroundColor: "#6B7F4F", color: "#FFFFFF" }}
            onClick={() => navigate("/plan")}
          >
            Plan Your Journey
          </Button>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8">
          <div className="text-center">
            <div className="text-2xl font-bold" style={{ color: "#5B3D2F" }}>
              500+
            </div>
            <div className="text-sm" style={{ color: "#333333" }}>
              Cultural Sites
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold" style={{ color: "#5B3D2F" }}>
              50+
            </div>
            <div className="text-sm" style={{ color: "#333333" }}>
              Eco Trails
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold" style={{ color: "#5B3D2F" }}>
              10k+
            </div>
            <div className="text-sm" style={{ color: "#333333" }}>
              Happy Travelers
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
