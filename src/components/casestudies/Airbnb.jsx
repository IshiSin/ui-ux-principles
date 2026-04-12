import AnnotationOverlay from '../shared/AnnotationOverlay'
import GoodBadToggle from '../shared/GoodBadToggle'
import PrincipleTag from '../shared/PrincipleTag'

const annotations = [
  { id: 'photos', x: 3, y: 5, width: 94, height: 45, title: 'Full-Width Photo Grid', description: 'High-quality photos dominate. The visual hierarchy is clear: photos first, then price, then details. Photography IS the product.' },
  { id: 'price', x: 3, y: 55, width: 40, height: 20, title: 'Price Typography', description: 'The price is bold and upfront. Airbnb learned that hiding price creates anxiety. Transparency builds trust.' },
  { id: 'rating', x: 55, y: 55, width: 40, height: 20, title: 'Star Rating', description: 'Social proof immediately visible. The ★ icon is universal, no text needed. Gestalt similarity groups these at a glance.' },
]

function AirbnbListingMock() {
  return (
    <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
      {/* Photo grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '180px 90px', gap: '4px' }}>
        <div style={{ gridRow: '1 / 3', background: 'linear-gradient(135deg, #f5c5a3, #e8956b)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px' }}>🏠</div>
        <div style={{ background: 'linear-gradient(135deg, #a3c4f5, #6b8fe8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>🛋️</div>
        <div style={{ background: 'linear-gradient(135deg, #c4f5a3, #8fe86b)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>🌿</div>
      </div>

      {/* Info */}
      <div style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
          <div>
            <p style={{ fontSize: '15px', fontWeight: '600', color: '#222', marginBottom: '6px' }}>Cozy apartment in Bandra West</p>
            <p style={{ fontSize: '13px', color: '#717171' }}>4 nights · Dec 20 – 24</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ fontSize: '14px' }}>★</span>
            <span style={{ fontSize: '13px', fontWeight: '600', color: '#222' }}>4.92</span>
            <span style={{ fontSize: '12px', color: '#717171' }}>(128)</span>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #e5e5e5', paddingTop: '18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '16px', fontWeight: '700', color: '#222' }}>₹4,200</span>
            <span style={{ fontSize: '14px', color: '#717171' }}> night</span>
          </div>
          <button style={{ padding: '8px 16px', background: '#ff385c', border: 'none', borderRadius: '8px', color: 'white', fontWeight: '700', fontSize: '14px', cursor: 'pointer' }}>
            Reserve
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Airbnb() {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '60px 36px 100px' }}>
      <div style={{ textAlign: 'center', marginBottom: '64px' }}>
        <p style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '0.1em', color: 'var(--accent-start)', textTransform: 'uppercase', marginBottom: '12px' }}>Case Study</p>
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: '900', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '16px' }}>Airbnb</h1>
        <p style={{ fontSize: '20px', color: 'var(--text-secondary)', maxWidth: '560px', margin: '0 auto', lineHeight: 1.5 }}>
          "Sell the experience, not the room."
        </p>
      </div>

      <div style={{ marginBottom: '64px' }}>
        <AnnotationOverlay annotations={annotations}>
          <AirbnbListingMock />
        </AnnotationOverlay>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '8px', textAlign: 'center' }}>
          Hover over the glowing dots to reveal UX annotations
        </p>
      </div>

      <div style={{ marginBottom: '64px' }}>
        <p style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.12em', color: 'var(--accent-start)', textTransform: 'uppercase', marginBottom: '16px' }}>What If Bad</p>
        <GoodBadToggle
          bad={
            <div style={{ padding: '16px' }}>
              <div style={{ background: 'white', borderRadius: '8px', padding: '28px' }}>
                <p style={{ fontSize: '12px', color: '#333', marginBottom: '4px' }}>Bandra West Apt - 1BHK - Non-AC - 2nd floor - No elevator - Shared kitchen - Quiet zone after 10pm - Check-in after 3pm</p>
                <p style={{ fontSize: '12px', color: '#333' }}>Price: See below (varies) | Rating: 4.9 | Reviews: 128 | Available: Check calendar | Min stay: 2 nights</p>
                <div style={{ background: '#ccc', height: '100px', marginTop: '8px', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', color: '#666' }}>
                  [Photo not loaded - enable images]
                </div>
              </div>
            </div>
          }
          good={<div style={{ padding: '16px' }}><AirbnbListingMock /></div>}
          badLabel="Text-Heavy Listing"
          goodLabel="Visual-First Airbnb"
        />
      </div>

      <div>
        <p style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.12em', color: 'var(--accent-start)', textTransform: 'uppercase', marginBottom: '12px' }}>Principles at work</p>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {['hierarchy', 'proximity', 'color', 'whitespace'].map(p => <PrincipleTag key={p} principle={p} />)}
        </div>
      </div>
    </div>
  )
}
