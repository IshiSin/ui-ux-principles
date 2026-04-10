import AnnotationOverlay from '../shared/AnnotationOverlay'
import GoodBadToggle from '../shared/GoodBadToggle'
import PrincipleTag from '../shared/PrincipleTag'

const annotations = [
  { id: 'categories', x: 3, y: 5, width: 94, height: 22, title: 'Category Chips', description: 'Horizontal scroll chips let users jump to food category instantly. Proximity groups them; repetition makes them scannable.' },
  { id: 'card', x: 3, y: 32, width: 60, height: 55, title: 'Restaurant Card', description: 'Photo + name + rating + time — all the information needed to decide. Visual hierarchy: photo → name → rating → ETA.' },
  { id: 'badge', x: 65, y: 32, width: 30, height: 18, title: 'Offer Badge', description: 'Bright color badge draws the eye. The urgency/discount creates a visual anchor — Gestalt figure-ground principle.' },
]

function ZomatoMock() {
  const categories = ['Biryani', 'Pizza', 'Burger', 'Chinese', 'Thali', 'Desserts']
  const restaurants = [
    { name: 'Biryani House', rating: '4.3', time: '28 min', offer: '40% off', cuisine: 'Biryani, Mughlai', price: '₹200 for two', color: '#ff6b35' },
    { name: 'Pizza Palace', rating: '4.5', time: '35 min', offer: null, cuisine: 'Italian, Pizza', price: '₹350 for two', color: '#e74c3c' },
  ]

  return (
    <div style={{ background: '#f5f5f5', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ background: 'white', padding: '16px' }}>
        <p style={{ fontSize: '18px', fontWeight: '800', color: '#282c3f', marginBottom: '4px' }}>Good morning, Ishi!</p>
        <p style={{ fontSize: '14px', color: '#93959f' }}>📍 Bandra West, Mumbai</p>
      </div>

      {/* Search */}
      <div style={{ padding: '12px 16px', background: 'white', borderBottom: '8px solid #f5f5f5' }}>
        <div style={{ background: '#f5f5f5', borderRadius: '8px', padding: '10px 16px', display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span>🔍</span>
          <span style={{ color: '#93959f', fontSize: '14px' }}>Restaurant name or a dish...</span>
        </div>
      </div>

      {/* Categories */}
      <div style={{ background: 'white', padding: '16px', marginBottom: '8px' }}>
        <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '4px' }}>
          {categories.map(cat => (
            <div key={cat} style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
              <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-start), var(--accent-end))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>🍛</div>
              <span style={{ fontSize: '11px', color: '#282c3f', fontWeight: '600' }}>{cat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Restaurants */}
      <div style={{ background: 'white', padding: '16px' }}>
        <p style={{ fontSize: '16px', fontWeight: '800', color: '#282c3f', marginBottom: '16px' }}>All Restaurants</p>
        {restaurants.map(r => (
          <div key={r.name} style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: '12px', marginBottom: '16px', cursor: 'pointer' }}>
            <div style={{ position: 'relative' }}>
              <div style={{ height: '80px', borderRadius: '8px', background: `linear-gradient(135deg, ${r.color}aa, ${r.color})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px' }}>🍽️</div>
              {r.offer && (
                <div style={{ position: 'absolute', bottom: '0', left: '0', right: '0', background: '#3d9970', padding: '3px 6px', borderRadius: '0 0 8px 8px', textAlign: 'center' }}>
                  <span style={{ fontSize: '10px', fontWeight: '800', color: 'white' }}>{r.offer}</span>
                </div>
              )}
            </div>
            <div>
              <p style={{ fontSize: '15px', fontWeight: '700', color: '#282c3f', marginBottom: '2px' }}>{r.name}</p>
              <p style={{ fontSize: '12px', color: '#93959f', marginBottom: '4px' }}>{r.cuisine}</p>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', background: '#48c479', color: 'white', padding: '2px 6px', borderRadius: '4px', fontWeight: '700' }}>★ {r.rating}</span>
                <span style={{ fontSize: '12px', color: '#93959f' }}>• {r.time}</span>
                <span style={{ fontSize: '12px', color: '#93959f' }}>• {r.price}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function ZomatoSwiggy() {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '48px 32px 80px' }}>
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <p style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '0.1em', color: 'var(--accent-start)', textTransform: 'uppercase', marginBottom: '12px' }}>Case Study</p>
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: '900', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '16px' }}>Zomato / Swiggy</h1>
        <p style={{ fontSize: '20px', color: 'var(--text-secondary)', maxWidth: '560px', margin: '0 auto', lineHeight: 1.5 }}>
          "Make choosing food feel effortless, not overwhelming."
        </p>
      </div>

      <div style={{ marginBottom: '48px' }}>
        <AnnotationOverlay annotations={annotations}>
          <ZomatoMock />
        </AnnotationOverlay>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '8px', textAlign: 'center' }}>
          Hover over the glowing dots to reveal UX annotations
        </p>
      </div>

      <div style={{ marginBottom: '48px' }}>
        <p style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.12em', color: 'var(--accent-start)', textTransform: 'uppercase', marginBottom: '16px' }}>What If Bad</p>
        <GoodBadToggle
          bad={
            <div style={{ padding: '16px' }}>
              <div style={{ background: '#f5f5f5', borderRadius: '8px', padding: '12px', maxHeight: '280px', overflow: 'auto' }}>
                <p style={{ fontSize: '10px', color: '#333', marginBottom: '8px', fontWeight: '700' }}>RESTAURANTS NEAR YOU (showing 1-50 of 2,847 results) | Sort: Default | Filter: All | Distance: All | Rating: All | Price: All | Cuisine: All | Offers: All | Time: All | New: All</p>
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} style={{ padding: '6px 0', borderBottom: '1px solid #ddd', fontSize: '11px', color: '#333' }}>
                    Restaurant {i + 1} | ★ 4.{i} | {20 + i * 5} min | ₹{200 + i * 50} for two | {i % 2 === 0 ? 'North Indian' : 'Chinese'}
                  </div>
                ))}
              </div>
            </div>
          }
          good={<div style={{ padding: '16px' }}><ZomatoMock /></div>}
          badLabel="Data Overload"
          goodLabel="Visual Discovery"
        />
      </div>

      <div>
        <p style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.12em', color: 'var(--accent-start)', textTransform: 'uppercase', marginBottom: '12px' }}>Principles at work</p>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {['hierarchy', 'color', 'proximity', 'gestalt'].map(p => <PrincipleTag key={p} principle={p} />)}
        </div>
      </div>
    </div>
  )
}
