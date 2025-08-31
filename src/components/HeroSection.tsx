import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Zap, ShoppingBag, Star } from 'lucide-react';

interface HeroSectionProps {
  onBrowseCategories?: () => void;
}

export const HeroSection = ({ onBrowseCategories }: HeroSectionProps) => {
  return (
    <section className="relative bg-gradient-hero text-white overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Hero Badge */}
          <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm">
            <Zap className="h-4 w-4 mr-2" />
            Flash Sale - Up to 50% Off
          </Badge>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Your One-Stop
            <span className="block text-primary-glow">Shopping Paradise</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            Discover millions of products with unbeatable prices, fast delivery, and exceptional customer service.
          </p>

          {/* Hero Stats */}
          <div className="flex flex-wrap justify-center gap-8 text-white/90">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5" />
              <span className="font-semibold">10M+ Products</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-primary-glow fill-current" />
              <span className="font-semibold">4.8/5 Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              <span className="font-semibold">24hr Delivery</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90 shadow-button text-lg px-8"
            >
              Shop Now
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              onClick={onBrowseCategories}
              className="border-warning text-warning hover:bg-warning hover:text-white backdrop-blur-sm text-lg px-8 transition-colors duration-300"
            >
              Browse Categories
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-6 pt-8 text-white/70">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              Free Shipping
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              30-Day Returns
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              Secure Checkout
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              24/7 Support
            </span>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
    </section>
  );
};