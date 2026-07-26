const pool = require('../config/db');

// POST /api/orders  { shippingAddress, phone }  (protected)
// Creates an order from the user's current cart, then empties the cart.
async function createOrder(req, res) {
  const connection = await pool.getConnection();
  try {
    const { shippingAddress, phone } = req.body;

    await connection.beginTransaction();

    const [cartRows] = await connection.query(
      `SELECT ci.product_id, ci.quantity, p.price
       FROM cart_items ci
       JOIN products p ON p.id = ci.product_id
       WHERE ci.user_id = ?`,
      [req.user.id]
    );

    if (cartRows.length === 0) {
      await connection.rollback();
      return res.status(400).json({ message: 'Your cart is empty' });
    }

    const totalAmount = cartRows.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const [orderResult] = await connection.query(
      `INSERT INTO orders (user_id, total_amount, shipping_address, phone, status)
       VALUES (?, ?, ?, ?, 'pending')`,
      [req.user.id, totalAmount, shippingAddress || null, phone || null]
    );

    const orderId = orderResult.insertId;

    const orderItemsValues = cartRows.map((item) => [orderId, item.product_id, item.quantity, item.price]);
    await connection.query(
      'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ?',
      [orderItemsValues]
    );

    await connection.query('DELETE FROM cart_items WHERE user_id = ?', [req.user.id]);

    await connection.commit();

    res.status(201).json({ orderId, totalAmount, message: 'Order placed successfully' });
  } catch (err) {
    await connection.rollback();
    console.error(err);
    res.status(500).json({ message: 'Server error while placing order' });
  } finally {
    connection.release();
  }
}

// GET /api/orders  (protected) - current user's order history
async function getMyOrders(req, res) {
  try {
    const [orders] = await pool.query(
      'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );

    for (const order of orders) {
      const [items] = await pool.query(
        `SELECT oi.quantity, oi.price, p.name, p.image
         FROM order_items oi
         JOIN products p ON p.id = oi.product_id
         WHERE oi.order_id = ?`,
        [order.id]
      );
      order.items = items;
    }

    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error while fetching orders' });
  }
}

// GET /api/orders/:id  (protected)
async function getOrderById(req, res) {
  try {
    const [orders] = await pool.query(
      'SELECT * FROM orders WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );
    if (orders.length === 0) return res.status(404).json({ message: 'Order not found' });

    const [items] = await pool.query(
      `SELECT oi.quantity, oi.price, p.name, p.image
       FROM order_items oi
       JOIN products p ON p.id = oi.product_id
       WHERE oi.order_id = ?`,
      [req.params.id]
    );

    res.json({ ...orders[0], items });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error while fetching order' });
  }
}

module.exports = { createOrder, getMyOrders, getOrderById };
