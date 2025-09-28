import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import CulturalShowcase from "@/components/CulturalShowcase";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <Features />
        <CulturalShowcase />
      </main>
    </div>
  );
};

export default Index;
