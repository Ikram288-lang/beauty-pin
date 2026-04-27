'use client';

import React, { useCallback, useState } from 'react';
import type { Product } from '@/types/products';

interface ProductCardProps {
  product: Product;
  onCardClick?: () => void;
  onAddClick?: () => void;
}

const EMOJI: Record<Product['img'], string> = {
  ring: '💍',
  lip: '💄',
  pendant: '📿',
  serum: '🧴',
  hoops: '✨',
  blush: '🌸',
};

const PLACEHOLDER_CLASS: Record<Product['img'], string> = {
  ring: 'ph-ring',
  lip: 'ph-lip',
  pendant: 'ph-pendant',
  serum: 'ph-serum',
  hoops: 'ph-hoops',
  blush: 'ph-blush',
};

const conditionStyle: Record<Product['condition'], string> = {
  New: 'bg-ebay-green text-white',
  Used: 'bg-gray-500 text-white',
  Refurbished: 'bg-blue-500 text-white',
  'Open box': 'bg-orange-500 text-white',
};

const ProductCard: React.FC<ProductCardProps> = ({ product, onCardClick, onAddClick }) => {
  const [saved, setSaved] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleAddClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onAddClick?.();
  }, [onAddClick]);

  const handleSave = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setSaved(s => !s);
  }, []);

  const price = product.sale ?? product.price;
  const isAuction = product.listingType === 'auction';
  const isFree = product.shipping === 'Free';
  const isHot = isAuction && (product.bids ?? 0) > 10;
  // time string contains 'h' but not 'd' → ending within a day
  const isEndingSoon = !!product.timeLeft && product.timeLeft.includes('h') && !product.timeLeft.includes('d');

  const aspectClass =
    product.imageAspect === 'portrait' ? 'aspect-[3/4]' :
    product.imageAspect === 'tall'     ? 'aspect-[2/3]' :
    'aspect-square';

  const showImage = product.image && !imgError;

  return (
    <div
      className="group bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 cursor-pointer"
      onClick={onCardClick}
    >
      {/* Image */}
      <div className={`relative ${aspectClass} overflow-hidden ${PLACEHOLDER_CLASS[product.img]}`}>
        {showImage ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-4">
            <span className="text-5xl">{EMOJI[product.img]}</span>
            <span className="text-xs font-medium text-pin-muted text-center line-clamp-2">{product.name}</span>
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none group-hover:pointer-events-auto">
          {/* Save button */}
          <button
            type="button"
            className={`absolute top-2 right-2 px-3 py-1.5 rounded-full text-xs font-bold shadow-md transition-all pointer-events-auto ${
              saved ? 'bg-pin-text text-white' : 'bg-pin-red text-white hover:bg-pin-red-hover'
            }`}
            onClick={handleSave}
            aria-label={saved ? 'Unsave' : 'Save'}
          >
            {saved ? 'Saved' : 'Save'}
          </button>

          {/* Quick action bar */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3 pointer-events-auto">
            <button
              type="button"
              className={`w-full py-2 rounded-xl text-xs font-bold text-white transition-colors shadow-sm ${
                isAuction
                  ? 'bg-pin-red hover:bg-pin-red-hover'
                  : 'bg-ebay-blue hover:bg-ebay-blue-hover'
              }`}
              onClick={handleAddClick}
            >
              {isAuction ? `Place bid · ${product.bids} bids` : 'Add to cart'}
            </button>
          </div>
        </div>

        {/* Always-visible badges (hidden on hover so overlay takes over) */}
        <div className="absolute top-2 left-2 flex flex-col gap-1 group-hover:opacity-0 transition-opacity">
          {product.badge === 'sale' && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-pin-red text-white">SALE</span>
          )}
          {product.badge === 'new' && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-ebay-green text-white">NEW</span>
          )}
        </div>

        {/* Condition — always visible */}
        <div className="absolute top-2 left-2 group-hover:opacity-0 transition-opacity">
          {!product.badge && (
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${conditionStyle[product.condition]}`}>
              {product.condition}
            </span>
          )}
        </div>
      </div>

      {/* Card body */}
      <div className="p-3">
        {/* Watchers */}
        {product.watchers > 15 && (
          <div className="flex items-center gap-1 text-[10px] text-pin-muted mb-1.5">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
              <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
            </svg>
            {product.watchers} watching
          </div>
        )}

        {/* Title */}
        <h3 className="text-sm font-semibold text-pin-text leading-snug line-clamp-2 mb-0.5">
          {product.name}
        </h3>
        <p className="text-[11px] text-pin-muted mb-2 line-clamp-1">{product.sub}</p>

        {/* Price */}
        {isAuction ? (
          <div className="mb-1">
            <div className="text-[10px] text-pin-muted uppercase tracking-wide font-medium">Current bid</div>
            <div className={`text-base font-bold leading-tight ${isHot ? 'text-pin-red' : 'text-pin-text'}`}>
              ${price.toFixed(2)}
            </div>
          </div>
        ) : (
          <div className="flex items-baseline gap-1.5 mb-1">
            <span className="text-base font-bold text-pin-text">${price.toFixed(2)}</span>
            {product.sale && (
              <span className="text-xs text-pin-muted line-through">${product.price.toFixed(2)}</span>
            )}
          </div>
        )}

        {/* Auction timer */}
        {isAuction && product.timeLeft && (
          <div className={`flex items-center gap-1 text-[11px] mb-1.5 font-medium ${isEndingSoon ? 'text-pin-red' : 'text-pin-muted'}`}>
            <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
            </svg>
            {isEndingSoon && '⚡ '}{product.timeLeft} left · {product.bids} bids
          </div>
        )}

        {/* Shipping */}
        <div className={`text-[11px] mb-1.5 font-medium ${isFree ? 'text-ebay-green' : 'text-pin-muted'}`}>
          {isFree ? '✓ Free shipping' : `+ $${(product.shipping as number).toFixed(2)} shipping`}
        </div>

        {/* Seller */}
        <div className="flex items-center gap-1 text-[10px] text-pin-muted flex-wrap">
          <span className="font-semibold text-pin-text">{product.seller.name}</span>
          <span>·</span>
          <span className="text-ebay-green font-medium">⭐ {product.seller.rating}%</span>
          {product.sold > 0 && (
            <>
              <span>·</span>
              <span>{product.sold} sold</span>
            </>
          )}
        </div>

        {/* Stars */}
        <div className="flex items-center gap-0.5 mt-1.5">
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i} className={`text-xs ${i < product.rating ? 'text-ebay-yellow' : 'text-gray-200'}`}>★</span>
          ))}
          <span className="text-[10px] text-pin-muted ml-1">({product.rating}.0)</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
