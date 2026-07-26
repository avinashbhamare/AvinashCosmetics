import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import api from '../api/axios';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const justPlacedOrderId = location.state?.justPlacedOrderId;

  useEffect(() => {
    let cancelled = false;
    api.get('/orders')
      .then(({ data }) => { if (!cancelled) setOrders(data); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  if (loading) return <p className="loading-text">Loading your orders…</p>;

  if (orders.length === 0) {
    return (
      <div className="cart-page">
        <div className="empty-state">
          <h2>No orders yet</h2>
          <p>Once you place an order, it will show up here.</p>
          <Link to="/shop" className="primary-btn" style={{ marginTop: 20 }}>Browse Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>My Orders</h1>
      {justPlacedOrderId && (
        <div className="form-success" style={{ marginBottom: 20 }}>
          🎉 Order #{justPlacedOrderId} placed successfully! Thank you for shopping with us.
        </div>
      )}
      {orders.map((order) => (
        <div className="order-card" key={order.id}>
          <div className="order-card-header">
            <div>
              <strong>Order #{order.id}</strong>
              <div style={{ fontSize: '0.85rem', color: '#8a8a8a' }}>
                {new Date(order.created_at).toLocaleDateString()}
              </div>
            </div>
            <span className="order-status">{order.status}</span>
          </div>
          {order.items.map((item, idx) => (
            <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}>
              <span>{item.name} × {item.quantity}</span>
              <span>Rs {item.price * item.quantity}</span>
            </div>
          ))}
          <hr style={{ margin: '10px 0', border: 'none', borderTop: '1px solid #eee' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
            <span>Total</span><span>Rs {order.total_amount}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
