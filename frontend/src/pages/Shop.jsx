import { useSearchParams } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid';

export default function Shop() {
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search') || '';

  return (
    <ProductGrid
      heading={search ? `🔍 Results for "${search}"` : '🛍️ All Cosmetics Collection'}
      search={search || undefined}
    />
  );
}
