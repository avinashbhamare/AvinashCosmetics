import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, total, loading, updateQuantity, removeItem } = useCart();
  const navigate = useNavigate();

  if (loading) {
    return <p className="loading-text">Loading your cart…</p>;
  }

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="empty-state">
          <h2>🛒 Your cart is empty</h2>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/shop" className="primary-btn" style={{ marginTop: 20 }}>Start Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Your Cart</h1>
      {items.map((item) => (
        <div className="cart-item" key={item.cartItemId}>
          <img src={`/images/${item.product.image || 'n1.png'}`} alt={item.product.name} />
          <div>
            <strong>{item.product.name}</strong>
            <div style={{ color: '#8b3d74', fontSize: '0.85rem' }}>{item.product.category}</div>
            <div style={{ fontWeight: 700, marginTop: 5 }}>Rs {item.product.price}</div>
          </div>
          <div className="cart-qty">
            <button onClick={() => updateQuantity(item.cartItemId, Math.max(1, item.quantity - 1))}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}>+</button>
          </div>
          <button className="cart-remove" onClick={() => removeItem(item.cartItemId)}>Remove</button>
        </div>
      ))}

      <div className="cart-summary">
        <h3>Total: Rs {total}</h3>
        <p style={{ marginBottom: 15, color: '#6a6a6a' }}>Free shipping on orders above Rs 500</p>
        <button className="checkout-btn" onClick={() => navigate('/checkout')}>Proceed to Checkout →</button>
      </div>
    </div>
  );
}
