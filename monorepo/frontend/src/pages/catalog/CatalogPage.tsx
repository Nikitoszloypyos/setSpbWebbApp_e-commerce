import { Link } from 'react-router-dom';
import { useCatalog } from '@entities/product/api/product.queries';

export const CatalogPage = () => {
      const { data, isLoading, isError } = useCatalog();

      if (isLoading) return <div style={{ padding: 40 }}>Загрузка каталога... ⏳</div>;
      if (isError) return <div style={{ padding: 40, color: 'red' }}>Ошибка загрузки данных! ❌</div>;
      if (!data) return null;

      return (
          <div style={{ padding: '40px', fontFamily: 'system-ui' }}>
                <Link to="/" style={{ color: 'gray', textDecoration: 'none' }}>← На главную</Link>
                <h1>Каталог электросамокатов</h1>

                <div style={{ display: 'flex', gap: '20px', marginTop: '20px', flexWrap: 'wrap' }}>
                      {data.products.map((product) => (
                          <div key={product.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '12px', minWidth: '250px' }}>
                                <h3 style={{ margin: '0 0 10px 0' }}>{product.name}</h3>
                                <p style={{ margin: '5px 0' }}>Цена: <strong style={{ color: '#00a046' }}>{product.price} ₽</strong></p>

                                {/* Ссылка строится на основе ЧПУ (slug) */}
                                <Link
                                    to={`/product/${product.seo.slug}`}
                                    style={{ display: 'inline-block', marginTop: '10px', color: '#007bff', textDecoration: 'none' }}
                                >
                                      Подробнее →
                                </Link>
                          </div>
                      ))}
                </div>
          </div>
      );
};