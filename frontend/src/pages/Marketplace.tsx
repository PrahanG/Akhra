import { useState } from "react";
import Navigation from "@/components/Navigation";
import MarketplaceHero from "@/components/marketplace/MarketplaceHero";
import CategoryFilter from "@/components/marketplace/CategoryFilter";
import ProductCard from "@/components/marketplace/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const Marketplace = () => {
  // Marketplace Data
  const [marketplaceData, setMarketplaceData] = useState({
    handicrafts: [
      {
        id: 1,
        title: "Traditional Dokra Art",
        description: "Handcrafted brass figurines using ancient lost-wax casting technique by Jharkhand tribal artisans.",
        price: "₹2,500",
        image: "public/1/dhokra.jpeg",
        seller: "Santhal Artisan Collective",
        rating: 4.8,
        category: "handicrafts",
      },
      {
        id: 2,
        title: "Bamboo Craft Set",
        description: "Eco-friendly bamboo baskets and decorative items made by local tribal communities.",
        price: "₹1,200",
        image: "public/1/bamboo.jpeg",
        seller: "Munda Craft Cooperative",
        rating: 4.6,
        category: "handicrafts",
      },
    ],
    events: [
      {
        id: 3,
        title: "Sarhul Festival Experience",
        description: "Join the sacred spring festival of worship and celebration with tribal communities.",
        price: "₹2,000",
        image: "public/1/sarhul.jpg",
        seller: "Cultural Heritage Tours",
        rating: 4.7,
        category: "events",
        date: "March 15-17, 2024",
      },
    ],
    homestays: [
      {
        id: 4,
        title: "Tribal Village Homestay",
        description: "Experience authentic village life with a Santhal family, includes traditional meals and cultural activities.",
        price: "₹1,800/night",
        image: "public/1/village.jpeg",
        seller: "Santhal Family Homestay",
        rating: 4.8,
        category: "homestays",
      },
    ],
    ecotourism: [
      {
        id: 5,
        title: "Betla National Park Safari",
        description: "Guided wildlife safari with tribal naturalists, spot elephants, tigers, and exotic birds.",
        price: "₹3,500",
        image: "public/1/betla.jpg",
        seller: "Wilderness Jharkhand",
        rating: 4.9,
        category: "ecotourism",
      },
    ],
    guides: [
      {
        id: 6,
        title: "Ravi Kumar - Certified Eco Guide",
        description: "Specialized in wildlife tours & eco-trails with 8+ years of experience.",
        price: "₹1,000/day",
        image: "public/ravi.jpg",
        seller: "Verified Local Guide",
        rating: 4.9,
        category: "guides",
      },
    ],
  });

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [priceRange, setPriceRange] = useState("all");
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("featured");

  const clearAllFilters = () => {
    setSelectedCategory("all");
    setPriceRange("all");
    setMinRating(0);
    setSortBy("featured");
    setSearchQuery("");
  };

  const categories = [
    { id: "all", label: "All Categories", count: 0 },
    { id: "handicrafts", label: "Handicrafts", count: marketplaceData.handicrafts.length },
    { id: "events", label: "Cultural Events", count: marketplaceData.events.length },
    { id: "homestays", label: "Homestays", count: marketplaceData.homestays.length },
    { id: "ecotourism", label: "Eco-Tourism", count: marketplaceData.ecotourism.length },
    { id: "guides", label: "Guides", count: marketplaceData.guides.length }, // ✅ new
  ];

  const allItems = [
    ...marketplaceData.handicrafts,
    ...marketplaceData.events,
    ...marketplaceData.homestays,
    ...marketplaceData.ecotourism,
    ...marketplaceData.guides,
  ];

  const extractPrice = (priceStr: string) => {
    const match = priceStr.match(/₹([\d,]+)/);
    return match ? parseInt(match[1].replace(/,/g, "")) : 0;
  };

  const filteredItems = allItems.filter((item) => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());

    let matchesPrice = true;
    if (priceRange !== "all") {
      const itemPrice = extractPrice(item.price);
      switch (priceRange) {
        case "under-1000":
          matchesPrice = itemPrice < 1000;
          break;
        case "1000-3000":
          matchesPrice = itemPrice >= 1000 && itemPrice <= 3000;
          break;
        case "above-3000":
          matchesPrice = itemPrice > 3000;
          break;
      }
    }

    const matchesRating = item.rating >= minRating;
    return matchesCategory && matchesSearch && matchesPrice && matchesRating;
  });

  const sortedItems = [...filteredItems].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return extractPrice(a.price) - extractPrice(b.price);
      case "price-high":
        return extractPrice(b.price) - extractPrice(a.price);
      case "rating":
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  // ✅ Add New Item Handler
  const handleAddItem = (category: keyof typeof marketplaceData) => {
    const newItem = {
      id: Date.now(),
      title: `New ${category} Item`,
      description: "This is a newly added item.",
      price: "₹999",
      image: "public/1/default.jpg",
      seller: "New Seller",
      rating: 4.5,
      category,
    };

    setMarketplaceData((prev) => ({
      ...prev,
      [category]: [...prev[category], newItem],
    }));
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F5F2EC" }}>
      <Navigation />
      <br />
      <br />
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Search */}
          <div className="flex flex-col lg:flex-row gap-6 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search for handicrafts, events, homestays..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              style={{ backgroundColor: "#B25F4C", color: "#fff" }}
              className="lg:w-auto w-full"
            >
              Advanced Filters
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Filter */}
            <div className="lg:col-span-1">
              <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                priceRange={priceRange}
                onPriceRangeChange={setPriceRange}
                minRating={minRating}
                onMinRatingChange={setMinRating}
                onClearFilters={clearAllFilters}
              />
            </div>

            {/* Products */}
            <div className="lg:col-span-3">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-[#5B3D2F]">
                  {sortedItems.length} Results Found
                </h2>
                <select
                  className="px-4 py-2 rounded-md border border-gray-300 bg-white text-gray-800"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">Sort by: Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Rating: High to Low</option>
                </select>
              </div>

              {/* ✅ Add Button per category */}
              {selectedCategory !== "all" && (
                <Button
                  onClick={() =>
                    handleAddItem(selectedCategory as keyof typeof marketplaceData)
                  }
                  style={{ backgroundColor: "#6B7F4F", color: "#fff" }}
                  className="mb-6"
                >
                  + Add New {selectedCategory}
                </Button>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {sortedItems.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>

              {sortedItems.length === 0 && (
                <div className="text-center py-12">
                  <h3 className="text-lg font-semibold text-gray-500 mb-2">
                    No results found
                  </h3>
                  <p className="text-gray-500">
                    Try adjusting your search or category filters
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <MarketplaceHero />
    </div>
  );
};

export default Marketplace;
