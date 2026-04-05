import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { QueryProvider } from './providers/QueryProvider';

// Импортируем наши новые страницы
import { HomePage } from '@pages/home/HomePage';
import { CatalogPage } from '@pages/catalog/CatalogPage';
import { ProductDetailsPage } from '@pages/product-details/ProductDetailsPage.tsx';
import { useCartStore } from '@entities/cart/model/cart.store';

// Создаем конфигурацию маршрутов
const router = createBrowserRouter([
      {
            path: '/',
            element: <HomePage />,
      },
      {
            path: '/catalog',
            element: <CatalogPage />,
      },
      {
            path: '/product/:slug',
            element: <ProductDetailsPage />,
      },
]);

export const App = () => {
      // Подключаемся к стору корзины
      const totalCount = useCartStore((state) => state.totalCount);
      const totalPrice = useCartStore((state) => state.totalPrice);

      return (
          <QueryProvider>
                {/* Простой глобальный Header */}
                <header style={{ padding: '15px 40px', background: '#222', color: 'white', display: 'flex', justifyContent: 'space-between' }}>
                      <strong style={{ fontSize: '20px' }}>Set Spb</strong>
                      <div>
                            🛒 В корзине: <strong>{totalCount} шт.</strong> на сумму <strong>{totalPrice} ₽</strong>
                      </div>
                </header>

                {/* Основной контент (страницы) */}
                <RouterProvider router={router} />
          </QueryProvider>
      );
};