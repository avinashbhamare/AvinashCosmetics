import { Link } from 'react-router-dom';
import RoutineSteps from '../components/RoutineSteps';
import ProductGrid from '../components/ProductGrid';

const steps = [
  { title: 'Prime', description: 'Smooth canvas with a primer that suits your skin type.' },
  { title: 'Foundation & Concealer', description: 'Even out skin tone and cover imperfections.' },
  { title: 'Eyes & Brows', description: 'Define eyes with shadow, liner, and fill brows.' },
  { title: 'Cheeks & Lips', description: 'Add blush, bronzer, and your favorite lipstick.' },
  { title: 'Set', description: 'Lock everything with a setting spray for all-day wear.' },
];

export default function Makeup() {
  return (
    <>
      <RoutineSteps
        title="💄 5-Step Makeup Application"
        bg="#fff0f5"
        steps={steps}
        image="/images/g1.jpg"
        imageAlt="Makeup look"
        caption="✨ Cruelty-free, long-lasting formulas"
      />

      <ProductGrid heading="🔥 Trending Makeup (15 Products)" category="makeup" />

      <div className="product-grid-2" style={{ margin: '40px auto' }}>
        <div className="product-grid-box product-grid-box2">
          <img src="/images/g1.jpg" alt="Festival Glam" />
          <div className="product-grid-text"><strong>Festival Glam</strong><span>40% Off Kits</span><Link to="/shop">Shop Now</Link></div>
        </div>
        <div className="product-grid-box product-grid-box3">
          <img src="/images/h1.jpg" alt="Full Face Set" />
          <div className="product-grid-text"><strong>Full Face Set</strong><span>Includes 5 items</span><Link to="/shop">Shop Now</Link></div>
        </div>
      </div>

      <section style={{ background: '#f9f0e6', padding: 40, borderRadius: 30, maxWidth: 1100, margin: '30px auto' }}>
        <h3>💋 Makeup Tips</h3>
        <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, listStyle: 'disc', paddingLeft: 20 }}>
          <li>Always start with moisturized skin</li>
          <li>Use a damp sponge for dewy foundation</li>
          <li>Blend eyeshadow outward for lifted look</li>
          <li>Set concealer with translucent powder</li>
          <li>Exfoliate lips before matte lipstick</li>
          <li>Clean brushes weekly to avoid breakouts</li>
        </ul>
      </section>
    </>
  );
}
