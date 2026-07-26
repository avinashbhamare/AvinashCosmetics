import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer>
      <div className="footer-container">
        <div className="footer-company-box">
          <Link className="footer-logo" to="/">Avinash Cosmetics</Link>
          <p>Empowering beauty with cruelty-free, organic products. We believe in self-care that shines.</p>
          <div className="footer-social">
            <a href="#">📘</a><a href="#">📷</a><a href="#">🐦</a><a href="#">🎬</a>
          </div>
        </div>
        <div className="footer-link-box">
          <strong>Quick Links</strong>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="footer-link-box">
          <strong>Categories</strong>
          <ul>
            <li><Link to="/skincare">Skincare</Link></li>
            <li><Link to="/makeup">Makeup</Link></li>
            <li><Link to="/hair-care">Hair Care</Link></li>
          </ul>
        </div>
        <div className="footer-link-box">
          <strong>Support</strong>
          <ul>
            <li><a href="#">FAQs</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Returns</a></li>
            <li><a href="#">Track Order</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Avinash Cosmetics | Designed for Beauty Lovers</span>
        <span>✨ Free Shipping on Orders Rs 500+</span>
      </div>
    </footer>
  );
}
