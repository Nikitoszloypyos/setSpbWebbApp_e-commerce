import { useParams, Link } from 'react-router-dom';
import { useCatalog } from '@entities/product/api/product.queries';

// Импортируем нашу новую фичу 👇
import { AddToCartButton } from '@features/add-to-cart/ui/AddToCartButton';

export const ProductDetailsPage = () => {
      const { slug } = useParams<{ slug: string }>();
      const { data, isLoading } = useCatalog();

      if (isLoading) return <div style={{ padding: 40 }}>Загрузка товара... ⏳</div>;
      if (!data) return null;

      const product = data.products.find((p) => p.seo.slug === slug);

      if (!product) {
            return (
                <div style={{ padding: 40, fontFamily: 'system-ui' }}>
                      <h1>Товар не найден 🕵️‍♂️</h1>
                      <Link to="/catalog">Вернуться в каталог</Link>
                </div>
            );
      }

      return (
          <div style={{ padding: '40px', fontFamily: 'system-ui', maxWidth: '600px' }}>
                <Link to="/catalog" style={{ color: 'gray', textDecoration: 'none' }}>← В каталог</Link>
                <h1 style={{ marginTop: '20px' }}>{product.name}</h1>

                <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '12px', marginTop: '20px' }}>
                      <p style={{ fontSize: '24px', margin: '0 0 10px 0', color: '#00a046', fontWeight: 'bold' }}>
                            {product.price} ₽
                      </p>
                      <p style={{ margin: '5px 0' }}>Бренд: <strong>{product.brand}</strong></p>

                      <AddToCartButton product={product} />
                </div>

                <div style={{ marginTop: '30px' }}>
                      <h3>Характеристики:</h3>
                      <ul>
                            {product.attributes.map((attr, idx) => (
                                <li key={idx}><strong>{attr.name}:</strong> {attr.value}</li>
                            ))}
                      </ul>
                </div>
          </div>
      );
};