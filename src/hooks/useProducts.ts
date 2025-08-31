import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Product } from '@/types/product';

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Transform database products to match our Product interface
      const transformedProducts: Product[] = data?.map(dbProduct => ({
        id: dbProduct.id,
        name: dbProduct.name,
        price: Number(dbProduct.price),
        originalPrice: dbProduct.original_price ? Number(dbProduct.original_price) : undefined,
        image: dbProduct.image_url,
        rating: Number(dbProduct.rating || 0),
        reviewCount: dbProduct.review_count || 0,
        category: dbProduct.category,
        description: dbProduct.description || '',
        features: dbProduct.features || [],
        inStock: dbProduct.in_stock,
        shipping: dbProduct.shipping as 'free' | 'paid',
        prime: dbProduct.prime
      })) || [];

      setProducts(transformedProducts);
      setError(null);
    } catch (error: any) {
      setError(error.message);
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return {
    products,
    loading,
    error,
    refetch: fetchProducts
  };
};