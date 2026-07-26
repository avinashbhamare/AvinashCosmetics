import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import api from '../api/axios';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) {
      setItems([]);
      setTotal(0);
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.get('/cart');
      setItems(data.items);
      setTotal(data.total);
    } catch (err) {
      console.error('Failed to load cart', err);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  // Returns { success, requiresLogin }
  async function addToCart(productId, quantity = 1) {
    if (!isAuthenticated) {
      return { success: false, requiresLogin: true };
    }
    try {
      await api.post('/cart', { productId, quantity });
      await refreshCart();
      return { success: true };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Could not add to cart' };
    }
  }

  async function updateQuantity(cartItemId, quantity) {
    await api.put(`/cart/${cartItemId}`, { quantity });
    await refreshCart();
  }

  async function removeItem(cartItemId) {
    await api.delete(`/cart/${cartItemId}`);
    await refreshCart();
  }

  async function clearCart() {
    await api.delete('/cart');
    await refreshCart();
  }

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, total, itemCount, loading, addToCart, updateQuantity, removeItem, clearCart, refreshCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
