import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  async function handleAdd() {
    setAdding(true);
    const result = await addToCart(product.id, 1);
    setAdding(false);
    if (result.requiresLogin) {
      navigate('/login');
      return;
    }
    if (result.success) {
      setAdded(true);
      setTimeout(() => setAdded(false), 1500);
    }
  }

  return (
    <div className="new-product-box">
      <a className="new-product-img" href="#">
        {product.tag && <span>{product.tag}</span>}
        <img src={`/images/${product.image || 'n1.png'}`} alt={product.name} />
      </a>
      <div className="new-product-text">
        <a className="new-product-title" href="#">{product.name}</a>
        <span className="price">Rs {product.price}</span>
        <a className="new-p-cart-btn" onClick={handleAdd} style={{ opacity: adding ? 0.6 : 1 }}>
          {added ? 'Added ✓' : adding ? 'Adding...' : 'Add To Cart'}
        </a>
      </div>
    </div>
  );
}
