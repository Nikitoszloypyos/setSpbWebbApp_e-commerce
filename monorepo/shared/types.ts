/**
 * ОБЩИЙ КОНТРАКТ ДАННЫХ (2026)
 * Этот файл импортируется и в Backend (парсер), и во Frontend (UI).
 */

// 1. Мета-данные для поисковиков (SEO)
export interface SEOData {
      title: string;       // <title>
      description: string; // <meta name="description">
      h1: string;          // Главный заголовок на странице
      slug: string;        // ЧПУ URL (например: 'elektrosamokat-halten-rs-01')
}

// 2. Структура товара (Product)
export interface Product {
      id: string;             // Оригинальный ID из XML
      sku: string;            // Артикул (для поиска и заказов)
      name: string;           // Название товара
      price: number;          // Текущая цена
      oldPrice?: number;      // Цена до скидки (опционально)
      brand: string;          // Бренд (Halten, Xiaomi и т.д.)
      categoryId: string;     // ID категории для фильтрации
      description: string;    // Описание (HTML-строка из XML)

      // Пути к картинкам (уже обработанным в WebP)
      mainImage: string;      // Главное фото: '/images/products/id_main.webp'
      images: string[];       // Доп. фото: ['/images/products/id_1.webp', ...]

      // Технические характеристики
      attributes: {
            name: string;
            value: string;
      }[];

      seo: SEOData;           // SEO-данные, сгенерированные парсером
}

// 3. Структура категории
export interface Category {
      id: string;
      parentId: string | null;
      name: string;
      slug: string;
      seo: {
            title: string;
            description: string;
      };
}

// 4. Правило для SEO-движка (создается в админке)
export interface SEORule {
      id: string;
      targetCategoryId?: string; // Применить к категории (опционально)
      targetBrand?: string;      // Применить к бренду (опционально)

      // Шаблоны с переменными типа {name}, {price}, {brand}
      templateTitle: string;
      templateDescription: string;
      templateH1: string;
}

// 5. Итоговая структура JSON-файла, который выдаст парсер
export interface CatalogSnapshot {
      updatedAt: string;         // Дата последнего парсинга
      products: Product[];
      categories: Category[];
}
