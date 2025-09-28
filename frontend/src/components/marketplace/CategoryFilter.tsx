import { Badge } from "@/components/ui/badge";
import { 
  Palette, 
  Calendar, 
  Home, 
  Leaf,
  Grid3x3
} from "lucide-react";

interface Category {
  id: string;
  label: string;
  count: number;
}

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: string;
  onCategoryChange: (categoryId: string) => void;
  priceRange?: string;
  onPriceRangeChange?: (priceRange: string) => void;
  minRating?: number;
  onMinRatingChange?: (rating: number) => void;
  onClearFilters?: () => void;
}

const CategoryFilter = ({ 
  categories, 
  selectedCategory, 
  onCategoryChange, 
  priceRange, 
  onPriceRangeChange, 
  minRating, 
  onMinRatingChange,
  onClearFilters
}: CategoryFilterProps) => {
  const getCategoryIcon = (categoryId: string) => {
    switch (categoryId) {
      case "all":
        return Grid3x3;
      case "handicrafts":
        return Palette;
      case "events":
        return Calendar;
      case "homestays":
        return Home;
      case "ecotourism":
        return Leaf;
      default:
        return Grid3x3;
    }
  };

  const getCategoryColor = (categoryId: string) => {
    switch (categoryId) {
      case "handicrafts":
        return "cultural";
      case "events":
        return "primary";
      case "homestays":
        return "accent";
      case "ecotourism":
        return "nature";
      default:
        return "secondary";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-foreground">Filters</h3>
        {onClearFilters && (
          <button
            onClick={onClearFilters}
            className="text-sm  hover:text-primary/80 transition-colors"
          >
            Clear All
          </button>
        )}
      </div>
      
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Categories</h3>
        <div className="space-y-2">
          {categories.map((category) => {
            const Icon = getCategoryIcon(category.id);
            const isSelected = selectedCategory === category.id;
            
            return (
              <button
                key={category.id}
                onClick={() => onCategoryChange(category.id)}
                className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all duration-200 ${
                  isSelected 
                    ? 'bg-primary/10 border-primary text-primary shadow-md' 
                    : 'bg-card border-border hover:bg-muted/50 text-card-foreground hover:border-primary/30'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    isSelected 
                      ? `bg-gradient-${getCategoryColor(category.id)}` 
                      : 'bg-muted'
                  }`}>
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-muted-foreground'}`} />
                  </div>
                  <span className="font-medium">{category.label}</span>
                </div>
                <Badge 
                  variant={isSelected ? "default" : "secondary"} 
                  className="text-xs"
                >
                  {category.count}
                </Badge>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range Filter */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Price Range</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <input 
              type="radio" 
              id="all-prices" 
              name="price" 
              className="text-primary" 
              checked={priceRange === "all"}
              onChange={() => onPriceRangeChange?.("all")}
            />
            <label htmlFor="all-prices" className="text-sm text-foreground">All Prices</label>
          </div>
          <div className="flex items-center gap-2">
            <input 
              type="radio" 
              id="under-1000" 
              name="price" 
              className="text-primary" 
              checked={priceRange === "under-1000"}
              onChange={() => onPriceRangeChange?.("under-1000")}
            />
            <label htmlFor="under-1000" className="text-sm text-foreground">Under ₹1,000</label>
          </div>
          <div className="flex items-center gap-2">
            <input 
              type="radio" 
              id="1000-3000" 
              name="price" 
              className="text-primary" 
              checked={priceRange === "1000-3000"}
              onChange={() => onPriceRangeChange?.("1000-3000")}
            />
            <label htmlFor="1000-3000" className="text-sm text-foreground">₹1,000 - ₹3,000</label>
          </div>
          <div className="flex items-center gap-2">
            <input 
              type="radio" 
              id="above-3000" 
              name="price" 
              className="text-primary" 
              checked={priceRange === "above-3000"}
              onChange={() => onPriceRangeChange?.("above-3000")}
            />
            <label htmlFor="above-3000" className="text-sm text-foreground">Above ₹3,000</label>
          </div>
        </div>
      </div>

      {/* Rating Filter */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Rating</h3>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <input 
              type="radio" 
              id="all-ratings" 
              name="rating" 
              className="text-primary" 
              checked={minRating === 0}
              onChange={() => onMinRatingChange?.(0)}
            />
            <label htmlFor="all-ratings" className="text-sm text-foreground">All Ratings</label>
          </div>
          {[5, 4, 3].map((rating) => (
            <div key={rating} className="flex items-center gap-2">
              <input 
                type="radio" 
                id={`rating-${rating}`} 
                name="rating" 
                className="text-primary" 
                checked={minRating === rating}
                onChange={() => onMinRatingChange?.(rating)}
              />
              <label htmlFor={`rating-${rating}`} className="text-sm text-foreground flex items-center gap-1">
                <span>{rating}+ Stars</span>
                <div className="flex">
                  {Array.from({ length: rating }, (_, i) => (
                    <span key={i} className="text-yellow-500 text-xs">★</span>
                  ))}
                </div>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryFilter;