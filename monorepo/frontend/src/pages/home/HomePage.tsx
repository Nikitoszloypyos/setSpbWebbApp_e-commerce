import { Link } from 'react-router-dom';

export const HomePage = () => {
      return (
          <div style={{ padding: '40px', fontFamily: 'system-ui', textAlign: 'center' }}>
                <h1>set-spb.ru</h1>
                <p style={{ color: 'gray', marginBottom: '30px' }}>
                      Самый быстрый магазин электросамокатов (2026 edition)
                </p>
                <Link
                    to="/catalog"
                    style={{ padding: '10px 20px', background: '#00a046', color: 'white', textDecoration: 'none', borderRadius: '8px' }}
                >
                      Перейти в каталог
                </Link>
          </div>
      );
};