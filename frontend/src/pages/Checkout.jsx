import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const { items, total, refreshCart } = useCart();
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function handlePlaceOrder(e) {
    e.preventDefault();
    setPlacing(true);
    setError(null);
    try {
      const { data } = await api.post('/orders', { shippingAddress: address, phone });
      await refreshCart();
      navigate('/orders', { state: { justPlacedOrderId: data.orderId } });
    } catch (err) {
      setError(err.response?.data?.message || 'Could not place your order. Please try again.');
    } finally {
      setPlacing(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="empty-state">
          <h2>Nothing to check out</h2>
          <p>Your cart is empty. Add a few products first!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Checkout</h1>

      <div className="cart-summary" style={{ textAlign: 'left', marginBottom: 25 }}>
        <h3 style={{ marginBottom: 10 }}>Order Summary</h3>
        {items.map((item) => (
          <div key={item.cartItemId} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
            <span>{item.product.name} × {item.quantity}</span>
            <span>Rs {item.product.price * item.quantity}</span>
          </div>
        ))}
        <hr style={{ margin: '10px 0', border: 'none', borderTop: '1px solid #eee' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem' }}>
          <span>Total</span><span>Rs {total}</span>
        </div>
      </div>

      {error && <div className="form-error">{error}</div>}

      <form onSubmit={handlePlaceOrder}>
        <textarea
          placeholder="Shipping Address *"
          required
          rows="3"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          style={{ width: '100%', margin: '10px 0', padding: 12, borderRadius: 20, border: '1px solid #ddd' }}
        />
        <input
          type="tel"
          placeholder="Contact Phone Number *"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={{ width: '100%', margin: '10px 0', padding: 12, borderRadius: 30, border: '1px solid #ddd' }}
        />
        <button type="submit" className="checkout-btn" disabled={placing} style={{ width: '100%', marginTop: 10 }}>
          {placing ? 'Placing Order…' : 'Place Order (Cash on Delivery)'}
        </button>
      </form>
    </div>
  );
}
