import { Link } from 'react-router-dom';
import RoutineSteps from '../components/RoutineSteps';
import ProductGrid from '../components/ProductGrid';

const steps = [
  { title: 'Cleanse', description: 'Start with a gentle, pH-balanced cleanser to remove impurities.' },
  { title: 'Tone', description: "Restore skin's pH and prep for serums with a hydrating toner." },
  { title: 'Treat', description: 'Apply targeted serums (Vitamin C, Retinol, Hyaluronic).' },
  { title: 'Moisturize', description: 'Seal in hydration with a cream suited to your skin type.' },
  { title: 'Protect', description: 'Never skip SPF 30+ during the day to prevent premature aging.' },
];

export default function Skincare() {
  return (
    <>
      <RoutineSteps
        title="✨ Your 5-Step Skincare Ritual"
        bg="#fef2f7"
        steps={steps}
        image="/images/s1.jpg"
        imageAlt="Skincare routine"
        caption="🌿 Natural, cruelty-free ingredients for radiant skin"
      />

      <ProductGrid heading="🌿 Our Skincare Collection (15 Products)" category="skincare" />

      <div className="product-grid-3" style={{ margin: '40px auto' }}>
        <div className="product-grid-box product-grid-box1">
          <img src="/images/s1.jpg" alt="Green Tea Range" />
          <div className="product-grid-text"><strong>Green Tea Range</strong><span>Anti-oxidant</span><Link to="/shop">Shop Now</Link></div>
        </div>
        <div className="product-grid-box product-grid-box2">
          <img src="/images/s2.jpg" alt="Novage Set" />
          <div className="product-grid-text"><strong>Novage Set</strong><span>3 in 1 Lotion</span><Link to="/shop">Shop Now</Link></div>
        </div>
        <div className="product-grid-box product-grid-box3">
          <img src="/images/s3.jpg" alt="24K Gold Mask" />
          <div className="product-grid-text"><strong>24K Gold Mask</strong><span>Luxury Glow</span><Link to="/shop">Shop Now</Link></div>
        </div>
      </div>

      <section style={{ background: '#f0f9f4', padding: 40, borderRadius: 30, maxWidth: 1100, margin: '30px auto' }}>
        <h3>🌟 Skincare Benefits</h3>
        <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, listStyle: 'disc', paddingLeft: 20 }}>
          <li>Reduces fine lines and wrinkles</li>
          <li>Improves skin elasticity</li>
          <li>Hydrates deep layers</li>
          <li>Protects from UV damage</li>
          <li>Even skin tone</li>
          <li>Fights acne and breakouts</li>
        </ul>
      </section>
    </>
  );
}
