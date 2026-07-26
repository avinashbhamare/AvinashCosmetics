import { useState } from 'react';
import api from '../api/axios';

export default function Contact() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', subject: 'Product Inquiry', orderNo: '', msg: '', newsletter: false,
  });
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message }
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { id, type, value, checked } = e.target;
    setForm((f) => ({ ...f, [id]: type === 'checkbox' ? checked : value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const { data } = await api.post('/contact', {
        name: form.name,
        email: form.email,
        phone: form.phone,
        subject: form.subject,
        orderNo: form.orderNo,
        message: form.msg,
        newsletter: form.newsletter,
      });
      setStatus({ type: 'success', message: data.message });
      setForm({ name: '', email: '', phone: '', subject: 'Product Inquiry', orderNo: '', msg: '', newsletter: false });
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.message || 'Something went wrong. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section style={{ maxWidth: 1200, margin: '40px auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, padding: 20 }}>
      <div>
        <h2>📞 Get in Touch</h2>
        <p>Have questions? We're here to help!</p>
        <div style={{ margin: '20px 0' }}>
          ✉️ support@avinashcosmetics.com<br />
          📞 +91 73918 65312<br />
          📍 Head Office: 123 Beauty Avenue, Andheri East, Mumbai - 400069
        </div>
        <div className="delivery-section">
          <h3>🚚 Delivery Locations</h3>
          <div className="address-list">
            <div className="address-card"><strong>Mumbai</strong><br />Andheri, Bandra, Dadar, Thane</div>
            <div className="address-card"><strong>Pune</strong><br />Koregaon Park, Viman Nagar, Hinjewadi</div>
            <div className="address-card"><strong>Nagpur</strong><br />Civil Lines, Dharampeth, Sadar</div>
            <div className="address-card"><strong>Delhi</strong><br />Connaught Place, Rajouri Garden</div>
            <div className="address-card"><strong>Bangalore</strong><br />Indiranagar, Koramangala</div>
          </div>
          <img src="/images/delivery-photo.jpg" alt="Delivery Van" className="delivery-photo" />
          <p style={{ marginTop: 15 }}>✨ Free shipping on orders above Rs 500 | Delivery within 3-5 business days</p>
        </div>
      </div>
      <div>
        <h2>Send a Message</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" id="name" placeholder="Full Name *" required value={form.name} onChange={handleChange}
                 style={{ width: '100%', margin: '10px 0', padding: 12, borderRadius: 30, border: '1px solid #ddd' }} />
          <input type="email" id="email" placeholder="Email Address *" required value={form.email} onChange={handleChange}
                 style={{ width: '100%', margin: '10px 0', padding: 12, borderRadius: 30, border: '1px solid #ddd' }} />
          <input type="tel" id="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange}
                 style={{ width: '100%', margin: '10px 0', padding: 12, borderRadius: 30, border: '1px solid #ddd' }} />
          <select id="subject" value={form.subject} onChange={handleChange}
                  style={{ width: '100%', margin: '10px 0', padding: 12, borderRadius: 30, border: '1px solid #ddd' }}>
            <option>Product Inquiry</option>
            <option>Order Status</option>
            <option>Returns/Refund</option>
            <option>Wholesale Enquiry</option>
            <option>Feedback</option>
          </select>
          <input type="text" id="orderNo" placeholder="Order Number (if applicable)" value={form.orderNo} onChange={handleChange}
                 style={{ width: '100%', margin: '10px 0', padding: 12, borderRadius: 30, border: '1px solid #ddd' }} />
          <textarea id="msg" rows="5" placeholder="Your Message *" required value={form.msg} onChange={handleChange}
                    style={{ width: '100%', margin: '10px 0', padding: 12, borderRadius: 20, border: '1px solid #ddd' }} />
          <div style={{ margin: '10px 0' }}>
            <label><input type="checkbox" id="newsletter" checked={form.newsletter} onChange={handleChange} /> Subscribe to newsletter</label>
          </div>
          <button type="submit" disabled={submitting}
                  style={{ background: '#000', color: '#fff', padding: '12px 30px', border: 'none', borderRadius: 40, cursor: 'pointer' }}>
            {submitting ? 'Sending…' : 'Send Message'}
          </button>
        </form>
        {status && (
          <div className={status.type === 'success' ? 'form-success' : 'form-error'} style={{ marginTop: 15 }}>
            {status.message}
          </div>
        )}
      </div>
    </section>
  );
}
