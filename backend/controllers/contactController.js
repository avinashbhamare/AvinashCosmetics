const pool = require('../config/db');

// POST /api/contact
async function submitContactForm(req, res) {
  try {
    const { name, email, phone, subject, orderNo, message, newsletter } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Name, email and message are required' });
    }

    await pool.query(
      `INSERT INTO contact_messages (name, email, phone, subject, order_no, message, newsletter)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [name, email, phone || null, subject || null, orderNo || null, message, !!newsletter]
    );

    res.status(201).json({ message: 'Thank you! Your message has been received.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error while submitting the form' });
  }
}

module.exports = { submitContactForm };
