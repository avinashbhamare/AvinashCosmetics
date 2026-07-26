import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid';
import api from '../api/axios';

export default function Home() {
  return (
    <>
      <section id="main">
        <div className="main-text">
          <span>New Arrival 2026</span>
          <h1>Discover <font>Your Beauty</font> with Avinash Cosmetics</h1>
          <p>
            Explore premium skincare, luxurious makeup, and organic hair care products. Elevate your
            beauty routine with nature-inspired formulas and cruelty-free ingredients. Free shipping on
            orders over Rs 500!
          </p>
          <Link to="/shop">Shop Now →</Link>
        </div>
        <div className="main-img">
          <img src="/images/n9.png" alt="Beauty Model" />
        </div>
      </section>

      <section className="product-grid-3">
        <div className="product-grid-box product-grid-box1">
          <img src="/images/s1.jpg" alt="Natural Lotion" />
          <div className="product-grid-text">
            <strong>Organic Skincare</strong>
            <span>100% Natural Ingredients</span>
            <Link to="/skincare">Explore</Link>
          </div>
        </div>
        <div className="product-grid-box product-grid-box2">
          <img src="/images/s2.jpg" alt="Luxury Set" />
          <div className="product-grid-text">
            <strong>Luxury Makeup Kits</strong>
            <span>Limited Edition</span>
            <Link to="/makeup">Explore</Link>
          </div>
        </div>
        <div className="product-grid-box product-grid-box3">
          <img src="/images/s3.jpg" alt="Gold Serum" />
          <div className="product-grid-text">
            <strong>24K Gold Serum</strong>
            <span>Anti-Aging Miracle</span>
            <Link to="/skincare">Explore</Link>
          </div>
        </div>
      </section>

      <ProductGrid heading="🔥 Trending Now" trending limit={10} />

      <section className="product-grid-half">
        <div className="product-grid-box product-grid-box2">
          <img src="/images/h1.jpg" alt="Makeup Collection" />
          <div className="product-grid-text">
            <strong>Complete Makeup Studio</strong>
            <span>30% Off on Kits</span>
            <Link to="/makeup">Shop Now</Link>
          </div>
        </div>
        <div className="product-grid-box product-grid-box1">
          <img src="/images/s1.jpg" alt="Natural" />
          <div className="product-grid-text"><strong>Organic Rituals</strong><span>Free Gift</span><Link to="/skincare">Shop Now</Link></div>
        </div>
        <div className="product-grid-box product-grid-box3">
          <img src="/images/s3.jpg" alt="Gold" />
          <div className="product-grid-text"><strong>Gold Edition</strong><span>Limited</span><Link to="/skincare">Shop Now</Link></div>
        </div>
      </section>

      <section id="popular-product">
        <div className="popular-heading">
          <h3>⭐ Most Loved by Customers</h3>
          <Link to="/shop">View All</Link>
        </div>
        <PopularGrid />
      </section>

      <section id="partner">
        <div className="partner-heading"><h3>Our Trusted Partners</h3></div>
        <div className="logo-container">
          <img src="/images/logo-1.png" alt="partner" />
          <img src="/images/logo-2.png" alt="partner" />
          <img src="/images/logo-3.png" alt="partner" />
          <img src="/images/logo-4.png" alt="partner" />
        </div>
      </section>

      <section className="product-grid-2">
        <div className="product-grid-box product-grid-box3">
          <img src="/images/g1.jpg" alt="Makeup" />
          <div className="product-grid-text"><strong>Festive Makeup Sale</strong><span>Up to 40% Off</span><Link to="/makeup">Shop Now</Link></div>
        </div>
        <div className="product-grid-box product-grid-box2">
          <img src="/images/g2.jpg" alt="Discount" />
          <div className="product-grid-text"><strong>Summer Skincare</strong><span>Buy 1 Get 1 Free</span><Link to="/skincare">Shop Now</Link></div>
        </div>
      </section>
    </>
  );
}

// Renders the "Most Loved" grid using the popular-product markup/styles
function PopularGrid() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let cancelled = false;
    api.get('/products', { params: { popular: 'true' } })
      .then(({ data }) => { if (!cancelled) setProducts(data.slice(0, 6)); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="popular-container">
      {products.map((p) => (
        <div className="popular-box" key={p.id}>
          <a className="popular-box-img" href="#"><img src={`/images/${p.image}`} alt={p.name} /></a>
          <div className="popular-box-text">
            <a href="#">{p.name}</a>
            <span className="p-category">{p.category.charAt(0).toUpperCase() + p.category.slice(1)}</span>
            <span className="p-price">Rs {p.price} {p.old_price && <del>Rs {p.old_price}</del>}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
