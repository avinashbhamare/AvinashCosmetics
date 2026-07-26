import { useEffect, useState } from 'react';
import api from '../api/axios';
import ProductCard from './ProductCard';

// Fetches products from the backend and renders them using the
// original .new-product-container / .new-product-box grid styles.
export default function ProductGrid({ heading, category, trending, popular, search, limit }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const params = {};
        if (category) params.category = category;
        if (trending) params.trending = 'true';
        if (popular) params.popular = 'true';
        if (search) params.search = search;

        const { data } = await api.get('/products', { params });
        if (!cancelled) {
          setProducts(limit ? data.slice(0, limit) : data);
        }
      } catch (err) {
        if (!cancelled) setError('Could not load products. Is the backend server running?');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [category, trending, popular, search, limit]);

  return (
    <section id="new_products">
      {heading && (
        <div className="new-p-heading">
          <h3>{heading}</h3>
        </div>
      )}
      {loading && <p className="loading-text">Loading products…</p>}
      {error && <p className="form-error">{error}</p>}
      {!loading && !error && products.length === 0 && (
        <p className="loading-text">No products found.</p>
      )}
      {!loading && !error && products.length > 0 && (
        <div className="new-product-container">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
