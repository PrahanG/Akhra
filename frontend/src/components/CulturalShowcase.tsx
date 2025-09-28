import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, TreePine, Mountain, Palmtree } from "lucide-react";

const CulturalShowcase = () => {
  const highlights = [
    {
      icon: Users,
      title: "Tribal Heritage",
      description: "Explore the rich traditions of Santhal, Munda, and Oraon communities",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center",
      stats: "32 Tribal Communities",
      gradient: "linear-gradient(135deg, #B25F4C, #5B3D2F)"
    },
    {
      icon: TreePine,
      title: "Forest Sanctuaries",
      description: "Discover pristine forests and wildlife in Betla and Palamau",
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop&crop=center",
      stats: "12 National Parks",
      gradient: "linear-gradient(135deg, #6B7F4F, #4A5C39)"
    },
    {
      icon: Mountain,
      title: "Sacred Hills",
      description: "Trek through Parasnath and other sacred mountains",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&crop=center",
      stats: "25+ Trekking Routes",
      gradient: "linear-gradient(135deg, #B25F4C, #6B7F4F)"
    },
    {
      icon: Palmtree,
      title: "Waterfalls",
      description: "Visit spectacular Hundru, Jonha, and Dassam waterfalls",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&crop=center",
      stats: "40+ Waterfalls",
      gradient: "linear-gradient(135deg, #6B7F4F, #4A5C39)"
    }
  ];

  return (
    <section className="py-20 px-6" style={{ backgroundColor: "#F5F2EC" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span style={{ background: "linear-gradient(135deg, #6B7F4F, #4A5C39)", WebkitBackgroundClip: "text", color: "transparent" }}>Cultural</span>
            {" & "}
            <span style={{ background: "linear-gradient(135deg, #B25F4C, #5B3D2F)", WebkitBackgroundClip: "text", color: "transparent" }}>Natural</span>
            {" Wonders"}
          </h2>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: "#333333" }}>
            Immerse yourself in Jharkhand's diverse landscapes and ancient tribal cultures, where every destination tells a story of heritage and natural beauty.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            return (
              <Card key={index} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
                <CardContent className="p-0">
                  <div className="h-48 flex items-center justify-center relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: `url(${highlight.image})` }}>
                    <Icon className="w-16 h-16 text-white opacity-80 group-hover:scale-110 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-[#B25F4C] transition-colors">{highlight.title}</h3>
                    <p className="text-sm mb-3" style={{ color: "#333333" }}>{highlight.description}</p>
                    <div className="text-xs font-medium px-3 py-1 rounded-full inline-block" style={{ backgroundColor: "rgba(178,95,76,0.1)", color: "#B25F4C" }}>
                      {highlight.stats}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="rounded-3xl p-8 md:p-12 text-center" style={{ background: "linear-gradient(135deg, #B25F4C, #5B3D2F)", color: "#fff" }}>
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Ready to Explore Jharkhand?</h3>
          <p className="text-xl mb-8 max-w-2xl mx-auto">Join thousands of travelers who have discovered the authentic beauty of tribal India with our AI-powered platform.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" style={{ backgroundColor: "#B25F4C", color: "#fff" }}>Start Planning Now</Button>
            <Button size="lg" style={{ backgroundColor: "#6B7F4F", color: "#fff" }}>Watch Demo Video</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CulturalShowcase;
