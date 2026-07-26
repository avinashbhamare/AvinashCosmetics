export default function RoutineSteps({ title, titleColor = '#ec26b1', bg = '#fef2f7', steps, image, imageAlt, caption }) {
  return (
    <section style={{ display: 'flex', maxWidth: 1200, margin: '30px auto', gap: 40, alignItems: 'center', flexWrap: 'wrap', padding: 20 }}>
      <div style={{ flex: 1, background: bg, borderRadius: 30, padding: 30 }}>
        <h2 style={{ color: titleColor }}>{title}</h2>
        <div style={{ margin: '20px 0' }}>
          {steps.map((step, idx) => (
            <div
              key={step.title}
              style={{ display: 'flex', alignItems: 'center', gap: 15, marginBottom: idx === steps.length - 1 ? 0 : 20 }}
            >
              <div style={{ background: '#fed2d1', width: 50, height: 50, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                {idx + 1}
              </div>
              <div><strong>{step.title}</strong><br />{step.description}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ flex: 1, textAlign: 'center' }}>
        <img src={image} alt={imageAlt} style={{ maxWidth: '100%', borderRadius: 30 }} />
        <p style={{ marginTop: 15 }}>{caption}</p>
      </div>
    </section>
  );
}
