'use client';

import React, { useState } from 'react';
import type { Product } from '@/types/products';

interface ProductModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart?: () => void;
}

const EMOJI: Record<Product['img'], string> = {
  ring: '💍',
  lip: '💄',
  pendant: '📿',
  serum: '🧴',
  hoops: '✨',
  blush: '🌸',
};

const conditionStyle: Record<Product['condition'], string> = {
  New: 'bg-ebay-green text-white',
  Used: 'bg-gray-500 text-white',
  Refurbished: 'bg-blue-500 text-white',
  'Open box': 'bg-orange-500 text-white',
};

const ProductModal: React.FC<ProductModalProps> = ({ product, isOpen, onClose, onAddToCart }) => {
  const [watchlisted, setWatchlisted] = useState(false);
  const [qty, setQty] = useState(1);
  const [imgError, setImgError] = useState(false);

  if (!isOpen) return null;

  const price = product.sale ?? product.price;
  const isAuction = product.listingType === 'auction';
  const isFree = product.shipping === 'Free';
  const isEndingSoon = !!product.timeLeft && product.timeLeft.includes('h') && !product.timeLeft.includes('d');
  const discount = product.sale ? Math.round((1 - product.sale / product.price) * 100) : 0;

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center z-50 p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full sm:rounded-2xl max-w-3xl sm:max-h-[94vh] overflow-y-auto shadow-modal animate-slide-up"
        onClick={e => e.stopPropagation()}
      >
        {/* Modal header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-pin-border sticky top-0 bg-white z-10 rounded-t-2xl">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-pin-red rounded-full flex items-center justify-center">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="white">
                <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
              </svg>
            </div>
            <span className="text-sm text-pin-muted">
              BeautyPin · {product.cat === 'jewellery' ? 'Jewellery' : 'Cosmetics'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-pin-bg hover:bg-gray-200 flex items-center justify-center transition-colors"
            aria-label="Close"
          >
            <svg className="w-4 h-4 text-pin-text" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <div className="flex flex-col md:flex-row">
          {/* Left — image */}
          <div className="md:w-[44%] p-5">
            <div className="relative rounded-xl overflow-hidden aspect-square bg-pin-bg">
              {product.image && !imgError ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                  <span className="text-7xl">{EMOJI[product.img]}</span>
                  <p className="text-pin-muted text-sm text-center px-4">{product.name}</p>
                </div>
              )}
              <div className="absolute top-3 left-3">
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${conditionStyle[product.condition]}`}>
                  {product.condition}
                </span>
              </div>
            </div>

            {/* Thumbnail strip */}
            <div className="flex gap-2 mt-3">
              {Array.from({ length: 4 }, (_, i) => (
                <button
                  type="button"
                  key={i}
                  className={`w-12 h-12 rounded-lg bg-pin-bg flex items-center justify-center border-2 transition-colors ${i === 0 ? 'border-ebay-blue' : 'border-transparent hover:border-pin-border'}`}
                >
                  <span className="text-xl">{EMOJI[product.img]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right — eBay-style listing details */}
          <div className="md:w-[56%] p-5 md:pl-2">
            <h1 className="text-xl font-bold text-pin-text leading-snug mb-1">{product.name}</h1>
            <p className="text-sm text-pin-muted mb-3">{product.sub}</p>

            {/* Rating row */}
            <div className="flex items-center gap-3 pb-4 mb-4 border-b border-pin-border">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }, (_, i) => (
                  <span key={i} className={`text-sm ${i < product.rating ? 'text-ebay-yellow' : 'text-gray-200'}`}>★</span>
                ))}
              </div>
              <span className="text-xs text-pin-muted">{product.rating}.0 · {product.sold} sold</span>
              <span className="ml-auto text-xs text-pin-muted flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                  <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
                </svg>
                {product.watchers} watching
              </span>
            </div>

            {/* Price section */}
            {isAuction ? (
              <div className="pb-4 mb-4 border-b border-pin-border">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-pin-muted font-medium">Current bid</span>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${isEndingSoon ? 'bg-red-100 text-pin-red' : 'bg-pin-bg text-pin-muted'}`}>
                    {isEndingSoon ? '⚡ Ending soon' : '🕒 ' + product.timeLeft + ' left'}
                  </span>
                </div>
                <div className={`text-3xl font-bold mb-1 ${(product.bids ?? 0) > 10 ? 'text-pin-red' : 'text-pin-text'}`}>
                  ${price.toFixed(2)}
                </div>
                <div className="text-sm text-pin-muted">[{product.bids} bids]</div>
                <div className="mt-2 text-sm text-pin-muted">
                  Buy It Now: <span className="font-semibold text-pin-text">${product.price.toFixed(2)}</span>
                </div>
              </div>
            ) : (
              <div className="pb-4 mb-4 border-b border-pin-border">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="text-3xl font-bold text-pin-text">${price.toFixed(2)}</span>
                  {product.sale && (
                    <>
                      <span className="text-base text-pin-muted line-through">${product.price.toFixed(2)}</span>
                      <span className="text-sm font-bold text-pin-red">{discount}% off</span>
                    </>
                  )}
                </div>
                <div className="text-xs text-pin-muted mt-1">Price includes applicable tax</div>
              </div>
            )}

            {/* Shipping */}
            <div className="flex items-start gap-3 mb-3">
              <svg className="w-4 h-4 text-pin-muted mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 5v4h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
              </svg>
              <div>
                <div className={`text-sm font-semibold ${isFree ? 'text-ebay-green' : 'text-pin-text'}`}>
                  {isFree ? 'Free standard shipping' : `$${(product.shipping as number).toFixed(2)} standard shipping`}
                </div>
                <div className="text-xs text-pin-muted">Estimated 3–5 business days</div>
              </div>
            </div>

            {/* Returns */}
            <div className="flex items-start gap-3 mb-4">
              <svg className="w-4 h-4 text-pin-muted mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4.5"/>
              </svg>
              <div>
                <div className="text-sm font-semibold text-pin-text">30-day returns</div>
                <div className="text-xs text-pin-muted">Hassle-free returns accepted</div>
              </div>
            </div>

            {/* Seller card */}
            <div className="bg-pin-bg rounded-xl p-3 mb-4">
              <div className="flex items-start justify-between mb-2.5">
                <div>
                  <div className="text-sm font-bold text-pin-text">{product.seller.name}</div>
                  <div className="text-xs text-pin-muted">{product.seller.sales.toLocaleString()} items sold</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-ebay-green">{product.seller.rating}%</div>
                  <div className="text-xs text-pin-muted">positive feedback</div>
                </div>
              </div>
              <div className="flex gap-2">
                <button type="button" className="flex-1 text-xs text-ebay-blue border border-ebay-blue rounded-lg py-1.5 hover:bg-blue-50 transition-colors font-semibold">
                  Contact seller
                </button>
                <button type="button" className="flex-1 text-xs text-ebay-blue border border-ebay-blue rounded-lg py-1.5 hover:bg-blue-50 transition-colors font-semibold">
                  View other items
                </button>
              </div>
            </div>

            {/* Qty selector (buy-now only) */}
            {!isAuction && (
              <div className="flex items-center gap-3 mb-4">
                <span className="text-sm text-pin-muted">Quantity:</span>
                <div className="flex items-center border border-pin-border rounded-lg overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setQty(q => Math.max(1, q - 1))}
                    className="w-8 h-8 text-pin-muted hover:bg-pin-bg flex items-center justify-center transition-colors text-lg"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="w-10 text-center text-sm font-semibold text-pin-text select-none">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty(q => q + 1)}
                    className="w-8 h-8 text-pin-muted hover:bg-pin-bg flex items-center justify-center transition-colors text-lg"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <span className="text-xs text-pin-muted">Many available</span>
              </div>
            )}

            {/* CTA buttons */}
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={onAddToCart}
                className={`w-full py-3.5 rounded-full text-sm font-bold text-white transition-colors ${
                  isAuction ? 'bg-pin-red hover:bg-pin-red-hover' : 'bg-ebay-blue hover:bg-ebay-blue-hover'
                }`}
              >
                {isAuction ? `Place bid — $${price.toFixed(2)}` : `Add to cart — $${(price * qty).toFixed(2)}`}
              </button>

              {isAuction && (
                <button
                  type="button"
                  className="w-full py-3.5 rounded-full text-sm font-bold border-2 border-ebay-blue text-ebay-blue hover:bg-blue-50 transition-colors"
                >
                  Buy It Now — ${product.price.toFixed(2)}
                </button>
              )}

              <button
                type="button"
                onClick={() => setWatchlisted(w => !w)}
                className="w-full py-2.5 rounded-full text-sm font-semibold border border-pin-border text-pin-muted hover:bg-pin-bg transition-colors flex items-center justify-center gap-2"
              >
                <svg
                  className={`w-4 h-4 transition-colors ${watchlisted ? 'fill-pin-red stroke-pin-red' : 'fill-none stroke-pin-muted'}`}
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
                {watchlisted ? 'Watching' : 'Add to watchlist'}
              </button>
            </div>

            {/* Description */}
            {product.description && (
              <div className="mt-5 pt-4 border-t border-pin-border">
                <h3 className="text-sm font-bold text-pin-text mb-2">Description</h3>
                <p className="text-sm text-pin-muted leading-relaxed">{product.description}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
