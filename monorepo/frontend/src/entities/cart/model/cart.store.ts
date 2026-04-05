import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {Product} from '@shared-contract/types';
import type {CartItem} from './types';

// Описываем, что умеет наша корзина
interface CartState {
      items: CartItem[];
      totalPrice: number;
      totalCount: number;

      // Действия
      addToCart: (product: Product) => void;
      removeFromCart: (productId: string) => void;
      clearCart: () => void;
}

// Вспомогательная функция для пересчета итогов
const calculateTotals = (items: CartItem[]) => {
      return items.reduce(
          (acc, item) => {
                acc.totalPrice += item.price * item.quantity;
                acc.totalCount += item.quantity;
                return acc;
          },
          { totalPrice: 0, totalCount: 0 }
      );
};

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
              items: [],
              totalPrice: 0,
              totalCount: 0,

              addToCart: (product) => {
                    const currentItems = get().items;
                    const existingItem = currentItems.find((item) => item.id === product.id);

                    let newItems: CartItem[];

                    if (existingItem) {
                          // Если товар уже есть, просто увеличиваем количество
                          newItems = currentItems.map((item) =>
                              item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                          );
                    } else {
                          // Если товара нет, добавляем новый с quantity: 1
                          newItems = [...currentItems, { ...product, quantity: 1 }];
                    }

                    const totals = calculateTotals(newItems);
                    set({ items: newItems, ...totals });
              },

              removeFromCart: (productId) => {
                    const newItems = get().items.filter((item) => item.id !== productId);
                    const totals = calculateTotals(newItems);
                    set({ items: newItems, ...totals });
              },

              clearCart: () => set({ items: [], totalPrice: 0, totalCount: 0 }),
        }),
        {
              name: 'jamstack-cart-storage', // Ключ, под которым данные будут лежать в localStorage
        }
    )
);