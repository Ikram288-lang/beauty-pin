'use client';

import React, { useState, useMemo, useEffect } from 'react';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';
import CartDrawer from './CartDrawer';
import { useCartStore } from '@/store/cart';
import type { Product } from '@/types/products';
import { initialProducts } from '@/types/products';

type Category = 'all' | 'jewellery' | 'cosmetics';
type SortBy = 'featured' | 'price-low' | 'price-high' | 'ending-soon' | 'most-bids';

const CATEGORIES: { value: Category; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'jewellery', label: 'Jewellery' },
  { value: 'cosmetics', label: 'Cosmetics' },
];

const PinLogo = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
    <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
  </svg>
);

const CatalogPage: React.FC = () => {
  const [activeCat, setActiveCat] = useState<Category>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortBy>('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [visibleCount, setVisibleCount] = useState(16);
  const [allProducts, setAllProducts] = useState(initialProducts);

  const cartCount = useCartStore((state) => state.getCartCount());
  const addToCart = useCartStore((state) => state.addToCart);
  const toggleCart = useCartStore((state) => state.toggleCart);

  useEffect(() => {
    const saved = localStorage.getItem('beautyworld-products');
    if (saved) {
      try { setAllProducts(JSON.parse(saved)); } catch { /* ignore */ }
    }
  }, []);

  useEffect(() => {
    setVisibleCount(16);
  }, [activeCat, sortBy, searchQuery]);

  const filteredProducts = useMemo(() => {
    let result = allProducts;

    if (activeCat !== 'all') {
      result = result.filter(p => p.cat === activeCat);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) || p.sub.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-low') {
      result = [...result].sort((a, b) => (a.sale ?? a.price) - (b.sale ?? b.price));
    } else if (sortBy === 'price-high') {
      result = [...result].sort((a, b) => (b.sale ?? b.price) - (a.sale ?? a.price));
    } else if (sortBy === 'ending-soon') {
      result = [...result].sort((a) => (a.listingType === 'auction' ? -1 : 1));
    } else if (sortBy === 'most-bids') {
      result = [...result].sort((a, b) => (b.bids ?? 0) - (a.bids ?? 0));
    }

    return result;
  }, [activeCat, allProducts, sortBy, searchQuery]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  return (
    <div className="min-h-screen bg-pin-bg">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white shadow-header">
        <div className="flex items-center gap-3 px-4 py-3 max-w-screen-2xl mx-auto">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className="w-9 h-9 bg-pin-red rounded-full flex items-center justify-center shadow-sm">
              <PinLogo />
            </div>
            <span className="font-bold text-pin-red text-xl hidden sm:block tracking-tight">
              BeautyPin
            </span>
          </div>

          {/* Search bar */}
          <div className="flex-1 max-w-2xl mx-auto">
            <div className="search-bar-wrap flex items-center px-4 py-2.5 gap-2">
              <svg className="w-4 h-4 text-pin-muted flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder="Search jewellery, cosmetics..."
                className="flex-1 bg-transparent text-sm text-pin-text outline-none placeholder:text-pin-muted"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-pin-muted hover:text-pin-text transition-colors"
                  aria-label="Clear search"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round"/>
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <a
              href="/admin"
              className="hidden sm:flex items-center text-xs font-semibold px-3 py-2 rounded-full bg-pin-bg text-pin-muted hover:bg-gray-200 transition-colors"
            >
              Admin
            </a>
            <button
              type="button"
              onClick={toggleCart}
              className="relative w-9 h-9 rounded-full bg-pin-bg hover:bg-gray-200 flex items-center justify-center transition-colors"
              aria-label="Open cart"
            >
              <svg className="w-5 h-5 text-pin-text" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" strokeLinejoin="round"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-pin-red text-white text-[10px] rounded-full flex items-center justify-center font-bold px-1">
                  {cartCount}
                </span>
              )}
            </button>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-pin-red to-pink-500 flex items-center justify-center text-white text-sm font-bold cursor-pointer select-none">
              A
            </div>
          </div>
        </div>

        {/* Category pills + sort */}
        <div className="border-t border-pin-border">
          <div className="flex items-center gap-2 px-4 py-2 max-w-screen-2xl mx-auto overflow-x-auto scrollbar-none">
            {CATEGORIES.map(cat => (
              <button
                type="button"
                key={cat.value}
                onClick={() => setActiveCat(cat.value)}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                  activeCat === cat.value
                    ? 'bg-pin-text text-white'
                    : 'bg-pin-bg text-pin-text hover:bg-gray-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setSortBy(s => s === 'ending-soon' ? 'featured' : 'ending-soon')}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                sortBy === 'ending-soon'
                  ? 'bg-pin-red text-white'
                  : 'bg-pin-bg text-pin-text hover:bg-gray-200'
              }`}
            >
              ⚡ Ending soon
            </button>
            <button
              type="button"
              onClick={() => setSortBy(s => s === 'most-bids' ? 'featured' : 'most-bids')}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                sortBy === 'most-bids'
                  ? 'bg-pin-red text-white'
                  : 'bg-pin-bg text-pin-text hover:bg-gray-200'
              }`}
            >
              🔥 Hot auctions
            </button>

            <div className="flex-shrink-0 ml-auto">
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value as SortBy)}
                className="text-sm px-3 py-1.5 rounded-full bg-pin-bg text-pin-text border-none outline-none cursor-pointer font-medium hover:bg-gray-200 transition-colors"
                aria-label="Sort products"
              >
                <option value="featured">Featured</option>
                <option value="ending-soon">Ending soon</option>
                <option value="most-bids">Most bids</option>
                <option value="price-low">Price: low–high</option>
                <option value="price-high">Price: high–low</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Main masonry grid */}
      <main className="max-w-screen-2xl mx-auto px-3 py-4 sm:px-4">
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-pin-text font-bold text-lg mb-1">No results found</p>
            <p className="text-pin-muted text-sm">Try a different search or category</p>
            <button
              type="button"
              className="mt-5 px-6 py-2.5 bg-pin-red text-white rounded-full text-sm font-bold hover:bg-pin-red-hover transition-colors"
              onClick={() => { setSearchQuery(''); setActiveCat('all'); setSortBy('featured'); }}
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <p className="text-xs text-pin-muted mb-3 px-1">
              {filteredProducts.length} listings
            </p>

            <div className="masonry-grid">
              {visibleProducts.map(product => (
                <div key={product.id} className="masonry-item">
                  <ProductCard
                    product={product}
                    onCardClick={() => setSelectedProduct(product)}
                    onAddClick={() => addToCart(product)}
                  />
                </div>
              ))}
            </div>

            {hasMore && (
              <div className="flex justify-center mt-6 mb-10">
                <button
                  type="button"
                  onClick={() => setVisibleCount(c => c + 16)}
                  className="px-8 py-3 bg-white border-2 border-pin-border rounded-full text-sm font-bold text-pin-text hover:border-pin-text transition-colors shadow-card"
                >
                  Show more ({filteredProducts.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={() => {
            addToCart(selectedProduct);
            setSelectedProduct(null);
          }}
        />
      )}

      <CartDrawer />
    </div>
  );
};

export default CatalogPage;
