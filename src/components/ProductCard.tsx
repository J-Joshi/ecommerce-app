import { Star, ShoppingCart, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Product } from '@/types/product';
import { useCart } from '@/hooks/useCart';

interface ProductCardProps {
  product: Product;
  onProductClick: (product: Product) => void;
}

export const ProductCard = ({ product, onProductClick }: ProductCardProps) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating)
            ? 'text-primary fill-current'
            : i < rating
            ? 'text-primary fill-current opacity-50'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  const discountPercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Card 
      className="group cursor-pointer transition-all duration-300 hover:shadow-hover hover:-translate-y-1 bg-gradient-card border-0"
      onClick={() => onProductClick(product)}
    >
      <CardContent className="p-4">
        <div className="relative mb-4">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-48 object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
          />
          
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.prime && (
              <Badge className="bg-info text-white">Prime</Badge>
            )}
            {discountPercentage > 0 && (
              <Badge className="bg-destructive text-white">
                -{discountPercentage}%
              </Badge>
            )}
          </div>

          {/* Wishlist button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 bg-white/80 hover:bg-white opacity-0 group-hover:opacity-100 transition-all duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <Heart className="h-4 w-4" />
          </Button>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex">
              {renderStars(product.rating)}
            </div>
            <span className="text-sm text-muted-foreground">
              ({product.reviewCount.toLocaleString()})
            </span>
          </div>

           {/* Price */}
           <div className="flex items-center gap-2">
             <span className="text-2xl font-bold text-foreground">
               ₹{product.price}
             </span>
             {product.originalPrice && (
               <span className="text-sm text-muted-foreground line-through">
                 ₹{product.originalPrice}
               </span>
             )}
           </div>

          {/* Shipping */}
          <div className="flex items-center gap-2 text-sm">
            {product.shipping === 'free' && (
              <Badge variant="outline" className="text-success border-success">
                Free shipping
              </Badge>
            )}
            {product.prime && (
              <span className="text-info">Get it tomorrow</span>
            )}
          </div>

          {/* Stock status */}
          <div className="text-sm">
            {product.inStock ? (
              <span className="text-success">In Stock</span>
            ) : (
              <span className="text-destructive">Out of Stock</span>
            )}
          </div>

          {/* Add to cart button */}
          <Button
            variant="add-to-cart"
            className="w-full mt-4"
            onClick={handleAddToCart}
            disabled={!product.inStock}
          >
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};