import ChapterLayout from '../shared/ChapterLayout'
import GoodBadToggle from '../shared/GoodBadToggle'
import AnnotationOverlay from '../shared/AnnotationOverlay'
import SpotlightCard from '../shared/SpotlightCard'

const annotations = [
  { id: 'grid', x: 3, y: 5, width: 94, height: 40, title: 'Grid System', description: 'Everything aligns to an invisible grid. The consistent left edge creates a visual anchor that guides the eye.' },
  { id: 'edge', x: 3, y: 55, width: 40, height: 35, title: 'Edge Alignment', description: 'Text, images, and buttons all share a common left edge. This creates order and reduces cognitive load.' },
]

function AlignmentMock() {
  return (
    <div style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', padding: '32px', minHeight: '200px' }}>
      <div style={{ maxWidth: '480px' }}>
        <p style={{ fontSize: '11px', color: 'var(--accent-start)', fontWeight: '700', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>Product Launch</p>
        <h2 style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '12px', letterSpacing: '-0.02em', lineHeight: 1.2 }}>Everything Aligned</h2>
        <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '20px' }}>
          When elements share alignment, the design feels intentional and professional. Every element here shares a left edge.
        </p>
        <button style={{ padding: '11px 22px', background: 'linear-gradient(135deg, var(--accent-start), var(--accent-end))', border: 'none', borderRadius: '8px', color: 'white', fontWeight: '700', fontSize: '14px', cursor: 'pointer' }}>
          Learn More
        </button>
      </div>
    </div>
  )
}

function PlaceholderPlayground({ title }) {
  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '2px dashed var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '48px 32px',
      textAlign: 'center',
    }}>
      <div style={{ fontSize: '32px', marginBottom: '12px' }}>🎨</div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
        <strong style={{ color: 'var(--text-primary)' }}>{title}</strong> — Interactive playground coming soon
      </p>
    </div>
  )
}

export default function Alignment() {
  return (
    <ChapterLayout
      hero={
        <div style={{ textAlign: 'center', padding: '24px 0' }}>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: '900', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '16px' }}>
            <span className="gradient-text">Alignment</span> creates<br />invisible order.
          </h1>
          <p style={{ fontSize: '18px', color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto' }}>
            Nothing should be placed arbitrarily. Every element should have a visual connection to something else on the page.
          </p>
        </div>
      }
      playground={<PlaceholderPlayground title="Alignment Playground" />}
      goodBad={
        <GoodBadToggle
          bad={
            <div style={{ padding: '24px', background: 'var(--bg-card)', borderRadius: '12px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-primary)', textAlign: 'center', marginBottom: '8px' }}>Misaligned Design</h3>
              <p style={{ marginLeft: '32px', color: 'var(--text-secondary)', marginBottom: '12px' }}>This text starts at a random indent.</p>
              <button style={{ marginLeft: '15px', padding: '10px 20px', background: 'var(--accent-start)', border: 'none', borderRadius: '8px', color: 'white', cursor: 'pointer' }}>Button here</button>
              <p style={{ marginLeft: '55px', marginTop: '12px', color: 'var(--text-secondary)', fontSize: '13px' }}>And more text at yet another position.</p>
            </div>
          }
          good={
            <div style={{ padding: '24px', background: 'var(--bg-card)', borderRadius: '12px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px' }}>Aligned Design</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '12px' }}>All elements share a common left edge — instant order.</p>
              <button style={{ padding: '10px 20px', background: 'linear-gradient(135deg, var(--accent-start), var(--accent-end))', border: 'none', borderRadius: '8px', color: 'white', cursor: 'pointer', display: 'block' }}>Aligned Button</button>
              <p style={{ marginTop: '12px', color: 'var(--text-secondary)', fontSize: '13px' }}>Footer text, same edge.</p>
            </div>
          }
          badLabel="Random Placement"
          goodLabel="Grid-Aligned"
        />
      }
      spotlight={
        <SpotlightCard appName="Linear" tagline="Linear's interface is a masterclass in grid-based alignment." principleTags={['alignment', 'whitespace', 'hierarchy']}>
          <AnnotationOverlay annotations={annotations}>
            <AlignmentMock />
          </AnnotationOverlay>
        </SpotlightCard>
      }
      takeaway={
        <div style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.08))', border: '1px solid rgba(99,102,241,0.25)', borderRadius: 'var(--radius-xl)', padding: '32px 40px', textAlign: 'center' }}>
          <p style={{ fontSize: '24px', fontWeight: '800', letterSpacing: '-0.02em' }}>"Nothing should be placed arbitrarily."</p>
        </div>
      }
    />
  )
}
