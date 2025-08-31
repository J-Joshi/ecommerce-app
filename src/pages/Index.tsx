import { useState, useRef } from 'react';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { ProductCard } from '@/components/ProductCard';
import { ProductModal } from '@/components/ProductModal';
import { Cart } from '@/components/Cart';
import { useProducts } from '@/hooks/useProducts';
import { Product } from '@/types/product';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Index = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { products, loading, error } = useProducts();
  const { user } = useAuth();
  const categorySectionRef = useRef<HTMLDivElement>(null);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleCategoryFilter = (category: string) => {
    setCategoryFilter(category);
    // Clear search when switching categories for better UX
    if (searchQuery && category !== 'All') {
      setSearchQuery('');
    }
    // Scroll to products section when category is selected
    if (categorySectionRef.current) {
      categorySectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBrowseCategories = () => {
    // Scroll to the products section when browse categories is clicked
    if (categorySectionRef.current) {
      categorySectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesCategory = categoryFilter === 'All' || 
      product.category.toLowerCase() === categoryFilter.toLowerCase();
    
    const matchesSearch = !searchQuery || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesSearch;
  });

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Header 
          onCartClick={() => setIsCartOpen(true)}
          onCategoryFilter={handleCategoryFilter}
          onSearch={handleSearch}
        />
        
        <main>
          <HeroSection onBrowseCategories={handleBrowseCategories} />
          
          <section className="container mx-auto px-4 py-12 text-center">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Sign in to Start Shopping
              </h2>
              <p className="text-muted-foreground mb-8">
                Create an account or sign in to browse our amazing products, add items to your cart, and place orders.
              </p>
              <Button asChild size="lg">
                <Link to="/auth">Get Started</Link>
              </Button>
            </div>
          </section>
        </main>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header 
          onCartClick={() => setIsCartOpen(true)}
          onCategoryFilter={handleCategoryFilter}
          onSearch={handleSearch}
        />
        <div className="container mx-auto px-4 py-12 text-center">
          <p className="text-muted-foreground">Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <Header 
          onCartClick={() => setIsCartOpen(true)}
          onCategoryFilter={handleCategoryFilter}
          onSearch={handleSearch}
        />
        <div className="container mx-auto px-4 py-12 text-center">
          <p className="text-destructive">Error loading products: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onCartClick={() => setIsCartOpen(true)}
        onCategoryFilter={handleCategoryFilter}
        onSearch={handleSearch}
      />
      
      <main>
        <HeroSection onBrowseCategories={handleBrowseCategories} />
        
        {/* Products Section */}
        <section ref={categorySectionRef} className="container mx-auto px-4 py-12">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">
              {searchQuery 
                ? `Search Results${categoryFilter !== 'All' ? ` in ${categoryFilter}` : ''}`
                : categoryFilter === 'All' 
                  ? 'Featured Products' 
                  : `${categoryFilter} Products`
              }
            </h2>
            <p className="text-muted-foreground">
              {searchQuery 
                ? `Showing results for "${searchQuery}"`
                : 'Discover our handpicked selection of premium products'
              }
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onProductClick={setSelectedProduct}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                {searchQuery 
                  ? `No products found for "${searchQuery}"${categoryFilter !== 'All' ? ` in ${categoryFilter}` : ''}`
                  : `No products found in ${categoryFilter}`
                }
              </p>
              {searchQuery && (
                <p className="text-sm text-muted-foreground mt-2">
                  Try searching with different keywords or browse all categories
                </p>
              )}
            </div>
          )}
        </section>
      </main>

      <ProductModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
    </div>
  );
};

export default Index;
