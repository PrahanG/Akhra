import { Button } from "@/components/ui/button";
import { ShoppingBag, Users, Star, TrendingUp } from "lucide-react";

const MarketplaceHero = () => {
  const stats = [
    { icon: ShoppingBag, label: "Products", value: "500+" },
    { icon: Users, label: "Local Artisans", value: "200+" },
    { icon: Star, label: "Average Rating", value: "4.8" },
    { icon: TrendingUp, label: "Happy Customers", value: "1000+" }
  ];

  return (
    <section className="relative pt-24 pb-16 px-6 bg-gradient-nature overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full animate-float"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-white rounded-full animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-white rounded-full animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Local <span className="text-accent">Marketplace</span>
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8 leading-relaxed">
            Discover authentic tribal handicrafts, immerse in cultural events, 
            stay with local families, and explore eco-tourism experiences directly from Jharkhand's communities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg">
              Start Shopping
            </Button>
            <Button variant="outline" size="lg" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
              Browse Categories
            </Button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={index}
                className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-all duration-300"
              >
                <div className="inline-flex p-3 rounded-xl bg-white/20 mb-3">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-white/80">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MarketplaceHero;