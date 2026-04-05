import type {Product} from '@shared-contract/types';
import { useCartStore } from '@entities/cart/model/cart.store';

interface AddToCartButtonProps {
      product: Product;
}

export const AddToCartButton = ({ product }: AddToCartButtonProps) => {
      // Достаем нужные экшены и состояние из нашего Zustand-стора
      const addToCart = useCartStore((state) => state.addToCart);
      const cartItems = useCartStore((state) => state.items);

      // Проверяем, есть ли уже этот товар в корзине, чтобы показать красивый UI
      const itemInCart = cartItems.find((item) => item.id === product.id);

      return (
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginTop: '20px' }}>
                <button
                    onClick={() => addToCart(product)}
                    style={{
                          padding: '12px 24px',
                          background: itemInCart ? '#ff9900' : '#00a046', // Меняем цвет, если уже в корзине
                          color: 'white',
                          border: 'none',
                          borderRadius: '8px',
                          fontSize: '16px',
                          fontWeight: 'bold',
                          cursor: 'pointer',
                          transition: 'background 0.2s'
                    }}
                >
                      {itemInCart ? 'Добавить ещё (+1)' : 'В корзину 🛒'}
                </button>

                {/* Если товар в корзине, показываем счетчик */}
                {itemInCart && (
                    <span style={{ fontSize: '14px', color: '#555' }}>
          Уже в корзине: <strong>{itemInCart.quantity} шт.</strong>
        </span>
                )}
          </div>
      );
};