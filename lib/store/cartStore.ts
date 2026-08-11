import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface CartItem {
  id: string;
  name: string;
  flavor: string;
  priceCents: number;
  quantity: number;
  image?: string;
}

export const MAX_STOCK_PER_ITEM = 10;

interface CartStore {
  isOpen: boolean;
  items: CartItem[];
  
  // Actions
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  
  // Computed values
  getSubtotalCents: () => number;
  getShippingCents: () => number;
  getTaxCents: () => number;
  getTotalCents: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      isOpen: false,
      items: [
        // Default initial demo item if empty for user experience
        {
          id: 'watermelon',
          name: 'CORNER™ Performance Tin',
          flavor: 'Watermelon & Mint',
          priceCents: 4500,
          quantity: 1,
        },
      ],

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

      addItem: (newItem, quantityToAdd = 1) => {
        const currentItems = get().items;
        const existingIndex = currentItems.findIndex((item) => item.id === newItem.id);

        if (existingIndex > -1) {
          const updatedItems = [...currentItems];
          const existingItem = updatedItems[existingIndex];
          // Cap at maximum stock limit
          const newQty = Math.min(existingItem.quantity + quantityToAdd, MAX_STOCK_PER_ITEM);
          updatedItems[existingIndex] = { ...existingItem, quantity: newQty };
          set({ items: updatedItems, isOpen: true });
        } else {
          const initialQty = Math.min(quantityToAdd, MAX_STOCK_PER_ITEM);
          set({
            items: [...currentItems, { ...newItem, quantity: initialQty }],
            isOpen: true,
          });
        }
      },

      removeItem: (id) => {
        set({ items: get().items.filter((item) => item.id !== id) });
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        const cappedQuantity = Math.min(quantity, MAX_STOCK_PER_ITEM);
        set({
          items: get().items.map((item) =>
            item.id === id ? { ...item, quantity: cappedQuantity } : item
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      getSubtotalCents: () => {
        return get().items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);
      },

      getShippingCents: () => {
        const subtotal = get().getSubtotalCents();
        if (subtotal === 0) return 0;
        return subtotal >= 7000 ? 0 : 500; // Free shipping over $70
      },

      getTaxCents: () => {
        const subtotal = get().getSubtotalCents();
        return Math.round(subtotal * 0.08); // 8% estimated tax
      },

      getTotalCents: () => {
        const subtotal = get().getSubtotalCents();
        if (subtotal === 0) return 0;
        return subtotal + get().getShippingCents() + get().getTaxCents();
      },

      getItemCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },
    }),
    {
      name: 'corner-cart-storage',
      storage: createJSONStorage(() => (typeof window !== 'undefined' ? localStorage : ({} as any))),
      partialize: (state) => ({ items: state.items }),
    }
  )
);
