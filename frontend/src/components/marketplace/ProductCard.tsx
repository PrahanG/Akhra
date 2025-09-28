import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Star, 
  MapPin, 
  Calendar,
  Heart,
  ShoppingCart
} from "lucide-react";
import { useState } from "react";
import { useCart } from "./CartContext";
import { useToast } from "@/hooks/use-toast";

interface Product {
  id: number;
  title: string;
  description: string;
  price: string;
  image: string;
  seller: string;
  rating: number;
  category: string;
  date?: string;
  duration?: string;
  amenities?: string[];
}

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    addToCart(product);
    toast({
      title: "Added to cart!",
      description: `${product.title} has been added to your cart.`,
    });
  };
  const [isFavorite, setIsFavorite] = useState(false);

  const getCategoryColor = (category: string) => {
    switch (category) {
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

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "handicrafts":
        return "Handicraft";
      case "events":
        return "Event";
      case "homestays":
        return "Homestay";
      case "ecotourism":
        return "Eco-Tourism";
      default:
        return category;
    }
  };

  return (
    <Card className="group hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 border-border/50 bg-card/80 backdrop-blur-sm overflow-hidden">
      <div className="relative">
        <img 
          src={product.image} 
          alt={product.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3">
          <Badge variant="secondary" className={`bg-gradient-${getCategoryColor(product.category)} text-white`}>
            {getCategoryLabel(product.category)}
          </Badge>
        </div>
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-colors"
        >
          <Heart 
            className={`w-4 h-4 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} 
          />
        </button>
        
        {/* Special badges for specific categories */}
        {product.date && (
          <div className="absolute bottom-3 left-3">
            <Badge variant="outline" className="bg-white/90 text-foreground">
              <Calendar className="w-3 h-3 mr-1" />
              {product.date}
            </Badge>
          </div>
        )}
        
        {product.duration && (
          <div className="absolute bottom-3 right-3">
            <Badge variant="outline" className="bg-white/90 text-foreground">
              {product.duration}
            </Badge>
          </div>
        )}
      </div>

      <CardContent className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-card-foreground group-hover:text-primary transition-colors leading-tight">
            {product.title}
          </h3>
          <div className="text-lg font-bold text-primary shrink-0">
            {product.price}
          </div>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" />
          <span>{product.seller}</span>
        </div>

        <div className="flex items-center gap-1">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }, (_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground ml-1">
            {product.rating} ({Math.floor(Math.random() * 50) + 10} reviews)
          </span>
        </div>

        {/* Amenities for homestays */}
        {product.amenities && (
          <div className="flex flex-wrap gap-1">
            {product.amenities.slice(0, 3).map((amenity) => (
              <Badge key={amenity} variant="outline" className="text-xs">
                {amenity}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>

      <CardFooter className="p-4 pt-0 space-y-2">
        <div className="flex gap-2 w-full">
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-1"
          >
            View Details
          </Button>
          <Button 
            variant={getCategoryColor(product.category) as any}
            size="sm" 
            className="flex-1"
            onClick={handleAddToCart}
          >
            <ShoppingCart className="w-4 h-4 mr-1" />
            {product.category === 'events' || product.category === 'ecotourism' 
              ? 'Book Now' 
              : product.category === 'homestays' 
                ? 'Reserve' 
                : 'Add to Cart'
            }
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;