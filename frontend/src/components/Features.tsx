import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Map, Smartphone, ShoppingBag, MessageSquare, BarChart3, Eye, Shield } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Brain,
      title: "AI Itinerary Planning",
      description: "Get personalized travel plans based on your interests, budget, and cultural preferences.",
      gradient: "linear-gradient(135deg, #B25F4C, #5B3D2F)"
    },
    {
      icon: Eye,
      title: "AR/VR Previews",
      description: "Experience virtual tours of ancient tribal sites, waterfalls, and cultural landmarks before you visit.",
      gradient: "linear-gradient(135deg, #6B7F4F, #4A5C39)"
    },
    {
      icon: Map,
      title: "Interactive Maps",
      description: "Real-time location tracking with geo-tagged points of interest, transport options, and safety information.",
      gradient: "linear-gradient(135deg, #6B7F4F, #4A5C39)"
    },
    {
      icon: ShoppingBag,
      title: "Local Marketplace",
      description: "Direct access to authentic tribal handicrafts, homestays, local guides, and eco-tourism experiences.",
      gradient: "linear-gradient(135deg, #B25F4C, #6B7F4F)"
    },
    {
      icon: Shield,
      title: "Blockchain Security",
      description: "Secure transactions and verified local service providers with digital certification and trust scores.",
      gradient: "linear-gradient(135deg, #B25F4C, #5B3D2F)"
    },
    {
      icon: MessageSquare,
      title: "Smart Feedback",
      description: "AI-driven sentiment analysis helps continuously improve experiences and recommendations.",
      gradient: "linear-gradient(135deg, #6B7F4F, #4A5C39)"
    },
    {
      icon: BarChart3,
      title: "Tourism Analytics",
      description: "Real-time dashboards for tourism officials to monitor visitor trends and cultural impact.",
      gradient: "linear-gradient(135deg, #6B7F4F, #4A5C39)"
    },
    {
      icon: Smartphone,
      title: "Mobile-First Design",
      description: "Seamless experience across all devices with offline capabilities for remote tribal areas.",
      gradient: "linear-gradient(135deg, #B25F4C, #6B7F4F)"
    }
  ];

  return (
    <section className="py-20 px-6" style={{ backgroundColor: "#F5F2EC" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: "#5B3D2F" }}>
            Revolutionizing <span style={{ background: "linear-gradient(135deg, #B25F4C, #6B7F4F)", WebkitBackgroundClip: "text", color: "transparent" }}>Tourism</span>
          </h2>
          <p className="text-xl max-w-3xl mx-auto" style={{ color: "#333333" }}>
            Our AI-powered platform combines cutting-edge technology with deep cultural knowledge 
            to create unforgettable experiences in Jharkhand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex p-4 rounded-2xl mb-4" style={{ background: feature.gradient }}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3" style={{ color: "#5B3D2F" }}>{feature.title}</h3>
                  <p className="text-sm mb-4" style={{ color: "#333333" }}>{feature.description}</p>
                  <Button variant="outline" size="sm" className="w-full" style={{ borderColor: "#B25F4C", color: "#5B3D2F" }}>
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
