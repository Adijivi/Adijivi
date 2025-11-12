'use client';

import { useState, useEffect } from 'react';
import { Product, Category } from '@/types/product';
import ProductCard from './ProductCard';

interface ProductGridProps {
  category: Category;
}

export default function ProductGrid({ category }: ProductGridProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'top' | 'trending'>('top');

  useEffect(() => {
    fetchProducts();
  }, [category, view]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/products/${view}?category=${category}`);
      const data = await response.json();
      setProducts(data.products);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 h-[calc(100vh-280px)] flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">
          {view === 'top' ? '🏆 Top Sellers' : '🔥 Trending'}
        </h2>
        <div className="flex space-x-2">
          <button
            onClick={() => setView('top')}
            className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
              view === 'top'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Top
          </button>
          <button
            onClick={() => setView('trending')}
            className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
              view === 'trending'
                ? 'bg-purple-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Trending
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          </div>
        ) : products.length > 0 ? (
          products.map((product) => (
            <ProductCard key={product.id} product={product} compact />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <span className="text-4xl mb-2">📦</span>
            <p>No products found</p>
          </div>
        )}
      </div>
    </div>
  );
}
