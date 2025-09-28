// src/pages/About.tsx
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const About = () => {
  return (
    <div
      className="relative min-h-screen"
      style={{ backgroundColor: "#F5F2EC" }} // light beige background
    >
      {/* Fixed Navbar */}
      <Navigation />

      {/* Page Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-28 text-[#333333]">
        <h1
          className="text-5xl font-extrabold mb-8 text-center"
          style={{
            background: "linear-gradient(135deg, #B25F4C, #5B3D2F)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          About Jharkhand AI Tourism
        </h1>

        <p className="text-lg md:text-xl mb-16 text-center max-w-3xl mx-auto leading-relaxed">
          Jharkhand Tourism is a digital initiative designed to showcase the
          state’s natural beauty, cultural richness, and historical heritage.
          Our platform leverages modern technology to simplify travel planning,
          highlight key destinations, and connect tourists with authentic local
          experiences.
        </p>

        <section className="grid md:grid-cols-2 gap-8">
          <Card className="bg-white/80 backdrop-blur-md shadow-lg border-l-4 border-[#6B7F4F] hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle style={{ color: "#5B3D2F" }}>
                🌿 Vision
              </CardTitle>
            </CardHeader>
            <CardContent className="text-[#333333]">
              To transform Jharkhand into a globally recognized tourist destination
              by combining sustainability, culture, and innovation.
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-md shadow-lg border-l-4 border-[#6B7F4F] hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle style={{ color: "#5B3D2F" }}>
                🚀 Mission
              </CardTitle>
            </CardHeader>
            <CardContent className="text-[#333333]">
              To empower tourists with information, enhance accessibility,
              and support local communities through AI-driven tourism services.
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-md shadow-lg border-l-4 border-[#6B7F4F] hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle style={{ color: "#5B3D2F" }}>
                📍 What We Offer
              </CardTitle>
            </CardHeader>
            <CardContent className="text-[#333333] leading-relaxed">
              • Destination guides <br />
              • Travel planning tools <br />
              • Local marketplace for crafts & food <br />
              • Data-driven insights for tourism growth
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-md shadow-lg border-l-4 border-[#6B7F4F] hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle style={{ color: "#5B3D2F" }}>
                🤝 Our Commitment
              </CardTitle>
            </CardHeader>
            <CardContent className="text-[#333333] leading-relaxed">
              We are committed to preserving Jharkhand’s environment,
              promoting tribal culture, and creating memorable tourist experiences.
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default About;
