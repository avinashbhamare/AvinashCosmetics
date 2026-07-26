const pool = require('../config/db');

// GET /api/cart  (protected)
async function getCart(req, res) {
  try {
    const [rows] = await pool.query(
      `SELECT ci.id AS cart_item_id, ci.quantity, p.*
       FROM cart_items ci
       JOIN products p ON p.id = ci.product_id
       WHERE ci.user_id = ?
       ORDER BY ci.created_at DESC`,
      [req.user.id]
    );

    const items = rows.map((row) => ({
      cartItemId: row.cart_item_id,
      quantity: row.quantity,
      product: {
        id: row.id,
        name: row.name,
        category: row.category,
        tag: row.tag,
        price: row.price,
        old_price: row.old_price,
        image: row.image,
      },
    }));

    const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    res.json({ items, total });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error while fetching cart' });
  }
}

// POST /api/cart  { productId, quantity }  (protected)
async function addToCart(req, res) {
  try {
    const { productId, quantity = 1 } = req.body;
    if (!productId) return res.status(400).json({ message: 'productId is required' });

    await pool.query(
      `INSERT INTO cart_items (user_id, product_id, quantity)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE quantity = quantity + VALUES(quantity)`,
      [req.user.id, productId, quantity]
    );

    res.status(201).json({ message: 'Item added to cart' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error while adding to cart' });
  }
}

// PUT /api/cart/:cartItemId  { quantity }  (protected)
async function updateCartItem(req, res) {
  try {
    const { quantity } = req.body;
    if (!quantity || quantity < 1) {
      return res.status(400).json({ message: 'quantity must be at least 1' });
    }

    const [result] = await pool.query(
      'UPDATE cart_items SET quantity = ? WHERE id = ? AND user_id = ?',
      [quantity, req.params.cartItemId, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Cart item not found' });
    }

    res.json({ message: 'Cart item updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error while updating cart item' });
  }
}

// DELETE /api/cart/:cartItemId  (protected)
async function removeCartItem(req, res) {
  try {
    await pool.query('DELETE FROM cart_items WHERE id = ? AND user_id = ?', [
      req.params.cartItemId,
      req.user.id,
    ]);
    res.json({ message: 'Cart item removed' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error while removing cart item' });
  }
}

// DELETE /api/cart  (protected) - clear entire cart
async function clearCart(req, res) {
  try {
    await pool.query('DELETE FROM cart_items WHERE user_id = ?', [req.user.id]);
    res.json({ message: 'Cart cleared' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error while clearing cart' });
  }
}

module.exports = { getCart, addToCart, updateCartItem, removeCartItem, clearCart };
