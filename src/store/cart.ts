import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Product } from '@/types/products';

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartState {
  cart: CartItem[];
  isOpen: boolean;
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  getCartCount: () => number;
  getCartTotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: [],
      isOpen: false,
      
      addToCart: (product) => {
        set((state) => {
          const existing = state.cart.find(item => item.product.id === product.id);
          if (existing) {
            return {
              cart: state.cart.map(item =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              )
            };
          }
          return {
            cart: [...state.cart, { product, quantity: 1 }]
          };
        });
        get().openCart();
      },
      
      removeFromCart: (id) => set((state) => ({
        cart: state.cart.filter(item => item.product.id !== id)
      })),
      
      updateQuantity: (id, quantity) => set((state) => {
        if (quantity <= 0) {
          return {
            cart: state.cart.filter(item => item.product.id !== id)
          };
        }
        return {
          cart: state.cart.map(item =>
            item.product.id === id
              ? { ...item, quantity }
              : item
          )
        };
      }),
      
      clearCart: () => set({ cart: [] }),
      
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      
      getCartCount: () => get().cart.reduce((sum, item) => sum + item.quantity, 0),
      
      getCartTotal: () => get().cart.reduce((sum, item) => {
        const price = item.product.sale ?? item.product.price;
        return sum + price * item.quantity;
      }, 0)
    }),
    {
      name: 'beautyworld-cart',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ cart: state.cart })
    }
  )
);

