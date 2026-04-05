import { useQuery } from '@tanstack/react-query';
import type { CatalogSnapshot } from '@shared-contract/types.ts'

// 1. Обычная fetch-функция (имитируем запрос к бекенду, но читаем из public)
const fetchCatalog = async (): Promise<CatalogSnapshot> => {
      const response = await fetch('/data/products.json');
      if (!response.ok) {
            throw new Error('Не удалось загрузить каталог');
      }
      return response.json();
};

// 2. Публичный хук для использования в компонентах
export const useCatalog = () => {
      return useQuery({
            queryKey: ['catalog'],
            queryFn: fetchCatalog,
            // В Jamstack данные статичны, поэтому говорим Query не перезапрашивать их
            // при каждом переключении вкладок браузера
            staleTime: Infinity,
      });
};