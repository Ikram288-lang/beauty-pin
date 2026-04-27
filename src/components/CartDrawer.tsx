'use client';

import React, { useEffect } from 'react';
import { useCartStore } from '@/store/cart';
import type { Product } from '@/types/products';

const EMOJI: Record<Product['img'], string> = {
  ring: '💍', lip: '💄', pendant: '📿', serum: '🧴', hoops: '✨', blush: '🌸',
};

const CloseIcon = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CartDrawer: React.FC = () => {
  const { cart, isOpen, closeCart, updateQuantity, removeFromCart, clearCart, getCartTotal } = useCartStore();

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') closeCart(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, closeCart]);

  const total = getCartTotal();
  const itemCount = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white z-50 shadow-modal flex flex-col transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-pin-border">
          <div>
            <h2 className="text-base font-bold text-pin-text">Your Cart</h2>
            {itemCount > 0 && (
              <p className="text-xs text-pin-muted mt-0.5">{itemCount} item{itemCount !== 1 ? 's' : ''}</p>
            )}
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="w-8 h-8 rounded-full bg-pin-bg hover:bg-gray-200 flex items-center justify-center text-pin-muted hover:text-pin-text transition-all cursor-pointer"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-3 pb-16">
              <div className="w-16 h-16 rounded-2xl bg-pin-bg flex items-center justify-center">
                <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" className="text-pin-faint" aria-hidden="true">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" strokeLinejoin="round"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 01-8 0"/>
                </svg>
              </div>
              <p className="text-pin-text font-semibold">Your cart is empty</p>
              <p className="text-xs text-pin-muted">Save something you love</p>
              <button
                type="button"
                onClick={closeCart}
                className="mt-2 text-xs font-bold text-pin-red hover:text-pin-red-hover tracking-wide transition-colors cursor-pointer"
              >
                Continue shopping
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {cart.map((item) => {
                const price = item.product.sale ?? item.product.price;
                return (
                  <li key={item.product.id} className="flex gap-3 pb-4 border-b border-pin-border last:border-0">
                    {/* Thumbnail */}
                    <div className="w-16 h-16 flex-shrink-0 rounded-xl bg-pin-bg overflow-hidden">
                      {item.product.image ? (
                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover"/>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-2xl">
                          {EMOJI[item.product.img]}
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-pin-text truncate">{item.product.name}</p>
                      <p className="text-xs text-pin-muted mb-1">{item.product.sub}</p>
                      <p className="text-xs text-pin-muted mb-2">{item.product.condition}</p>

                      <div className="flex items-center justify-between">
                        {/* Quantity controls */}
                        <div className="flex items-center border border-pin-border rounded-lg overflow-hidden">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 flex items-center justify-center text-pin-muted hover:text-pin-text hover:bg-pin-bg transition-colors cursor-pointer"
                          >
                            −
                          </button>
                          <span className="w-6 text-center text-xs font-semibold text-pin-text tabular-nums select-none">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 flex items-center justify-center text-pin-muted hover:text-pin-text hover:bg-pin-bg transition-colors cursor-pointer"
                          >
                            +
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-pin-text tabular-nums">
                            ${(price * item.quantity).toFixed(2)}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.product.id)}
                            aria-label={`Remove ${item.product.name}`}
                            className="w-6 h-6 flex items-center justify-center text-pin-faint hover:text-pin-red transition-colors cursor-pointer"
                          >
                            <TrashIcon/>
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="px-5 py-4 border-t border-pin-border bg-pin-bg/60">
            <div className="flex justify-between items-center mb-0.5">
              <span className="text-sm text-pin-muted">Subtotal</span>
              <span className="text-base font-bold text-pin-text tabular-nums">${total.toFixed(2)}</span>
            </div>
            <p className="text-[11px] text-pin-faint mb-4">Shipping & taxes calculated at checkout</p>

            <button
              type="button"
              className="w-full bg-ebay-blue text-white py-3.5 rounded-full text-sm font-bold hover:bg-ebay-blue-hover transition-colors duration-200 cursor-pointer mb-2"
            >
              Go to checkout — ${total.toFixed(2)}
            </button>
            <button
              type="button"
              onClick={clearCart}
              className="w-full text-xs text-pin-muted hover:text-pin-red transition-colors cursor-pointer py-1 font-medium"
            >
              Clear cart
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
