import RoutineSteps from '../components/RoutineSteps';
import ProductGrid from '../components/ProductGrid';

const steps = [
  { title: 'Pre-wash Oil', description: 'Massage warm oil into scalp to nourish roots.' },
  { title: 'Shampoo', description: 'Use sulfate-free shampoo to cleanse without stripping.' },
  { title: 'Conditioner', description: 'Apply mid-lengths to ends, avoid scalp.' },
  { title: 'Mask / Treatment', description: 'Once a week, use a deep conditioning mask.' },
  { title: 'Protect', description: 'Apply heat protectant before styling.' },
];

export default function HairCare() {
  return (
    <>
      <RoutineSteps
        title="💇‍♀️ Healthy Hair Routine"
        bg="#f8efe7"
        steps={steps}
        image="/images/s2.jpg"
        imageAlt="Hair care"
        caption="🌿 Nourishing formulas for strong, shiny hair"
      />

      <ProductGrid heading="🌱 Best Hair Products (15 Items)" category="haircare" />

      <section style={{ background: '#e6f2ef', padding: 30, borderRadius: 30, margin: '40px auto', maxWidth: 1000 }}>
        <h3>🌟 Hair Care Tips</h3>
        <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, listStyle: 'disc', paddingLeft: 20 }}>
          <li>Use lukewarm water to prevent dryness</li>
          <li>Massage scalp for 5 mins to boost growth</li>
          <li>Apply hair mask once a week for deep repair</li>
          <li>Trim split ends every 6-8 weeks</li>
          <li>Avoid heat styling; air dry when possible</li>
          <li>Use a silk pillowcase to reduce breakage</li>
        </ul>
      </section>
    </>
  );
}
