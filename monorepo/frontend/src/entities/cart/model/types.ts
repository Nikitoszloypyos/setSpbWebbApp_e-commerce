import { type Product } from '@shared-contract/types.ts';

export interface CartItem extends Product {
      quantity: number;
}