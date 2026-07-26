const pool = require('../config/db');

// GET /api/products?category=skincare&search=serum&trending=true&popular=true
async function getProducts(req, res) {
  try {
    const { category, search, trending, popular } = req.query;
    let sql = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    if (category) {
      sql += ' AND category = ?';
      params.push(category);
    }
    if (search) {
      sql += ' AND name LIKE ?';
      params.push(`%${search}%`);
    }
    if (trending === 'true') {
      sql += ' AND is_trending = TRUE';
    }
    if (popular === 'true') {
      sql += ' AND is_popular = TRUE';
    }
    sql += ' ORDER BY id ASC';

    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error while fetching products' });
  }
}

// GET /api/products/:id
async function getProductById(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Product not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error while fetching product' });
  }
}

// POST /api/products (admin only)
async function createProduct(req, res) {
  try {
    const { name, category, tag, price, old_price, image, description, stock } = req.body;
    if (!name || !category || !price) {
      return res.status(400).json({ message: 'name, category and price are required' });
    }
    const [result] = await pool.query(
      `INSERT INTO products (name, category, tag, price, old_price, image, description, stock)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, category, tag || null, price, old_price || null, image || null, description || null, stock ?? 100]
    );
    res.status(201).json({ id: result.insertId, message: 'Product created' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error while creating product' });
  }
}

// PUT /api/products/:id (admin only)
async function updateProduct(req, res) {
  try {
    const fields = ['name', 'category', 'tag', 'price', 'old_price', 'image', 'description', 'stock'];
    const updates = [];
    const params = [];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates.push(`${field} = ?`);
        params.push(req.body[field]);
      }
    });

    if (updates.length === 0) {
      return res.status(400).json({ message: 'No fields provided to update' });
    }

    params.push(req.params.id);
    await pool.query(`UPDATE products SET ${updates.join(', ')} WHERE id = ?`, params);
    res.json({ message: 'Product updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error while updating product' });
  }
}

// DELETE /api/products/:id (admin only)
async function deleteProduct(req, res) {
  try {
    await pool.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.json({ message: 'Product deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error while deleting product' });
  }
}

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
