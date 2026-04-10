import ChapterLayout from '../shared/ChapterLayout'
import GoodBadToggle from '../shared/GoodBadToggle'
import AnnotationOverlay from '../shared/AnnotationOverlay'
import SpotlightCard from '../shared/SpotlightCard'

const annotations = [
  { id: 'closure', x: 3, y: 10, width: 40, height: 40, title: 'Closure', description: 'Our brains complete incomplete shapes. Logos often use partial shapes that we perceive as whole.' },
  { id: 'similarity', x: 55, y: 10, width: 40, height: 40, title: 'Similarity', description: 'Elements that look alike are perceived as related. Consistent styling groups items in the user\'s mind.' },
]

function GestaltMock() {
  return (
    <div style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', padding: '32px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
      {/* Closure example */}
      <div style={{ textAlign: 'center' }}>
        <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '16px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Closure</p>
        <svg width="80" height="80" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="30" fill="none" stroke="var(--accent-start)" strokeWidth="3" strokeDasharray="40 20" />
        </svg>
        <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '8px' }}>You see a circle, not gaps</p>
      </div>

      {/* Similarity example */}
      <div style={{ textAlign: 'center' }}>
        <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '16px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Similarity</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px', maxWidth: '120px', margin: '0 auto' }}>
          {[1,2,3,4,5,6,7,8,9].map(i => (
            <div key={i} style={{
              width: '28px', height: '28px', borderRadius: '50%',
              background: i % 3 === 0 ? 'var(--accent-start)' : 'var(--border)',
            }} />
          ))}
        </div>
        <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '8px' }}>Purple circles feel grouped</p>
      </div>
    </div>
  )
}

function PlaceholderPlayground({ title }) {
  return (
    <div style={{ background: 'var(--bg-card)', border: '2px dashed var(--border)', borderRadius: 'var(--radius-lg)', padding: '48px 32px', textAlign: 'center' }}>
      <div style={{ fontSize: '32px', marginBottom: '12px' }}>🧠</div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
        <strong style={{ color: 'var(--text-primary)' }}>{title}</strong> — Interactive playground coming soon
      </p>
    </div>
  )
}

export default function GestaltPrinciples() {
  return (
    <ChapterLayout
      hero={
        <div style={{ textAlign: 'center', padding: '24px 0' }}>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: '900', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '16px' }}>
            <span className="gradient-text">Gestalt</span> explains how<br />we see wholes, not parts.
          </h1>
          <p style={{ fontSize: '18px', color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto' }}>
            The brain is wired to find patterns and create meaning. Design with the brain, not against it.
          </p>
        </div>
      }
      playground={<PlaceholderPlayground title="Gestalt Principles Explorer" />}
      goodBad={
        <GoodBadToggle
          bad={
            <div style={{ padding: '16px', background: 'var(--bg-card)', borderRadius: '12px' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '16px' }}>Navigation items scattered at random intervals:</p>
              <div style={{ display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' }}>
                <span style={{ padding: '6px 12px', background: 'var(--accent-start)', borderRadius: '4px', color: 'white', fontSize: '13px' }}>Home</span>
                <span style={{ padding: '6px 12px', background: 'var(--error)', borderRadius: '20px', color: 'white', fontSize: '11px' }}>About</span>
                <span style={{ padding: '6px', color: 'var(--text-secondary)', fontSize: '14px' }}>Products</span>
                <span style={{ padding: '6px 12px', background: 'var(--warning)', borderRadius: '0px', color: 'var(--bg-primary)', fontSize: '13px', fontWeight: '700' }}>Blog</span>
                <span style={{ padding: '6px 12px', background: 'var(--success)', borderRadius: '8px', color: 'white', fontSize: '12px' }}>Contact</span>
              </div>
            </div>
          }
          good={
            <div style={{ padding: '16px', background: 'var(--bg-card)', borderRadius: '12px' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '16px' }}>Same items, consistent pattern — the group is immediately perceived:</p>
              <div style={{ display: 'flex', gap: '4px', alignItems: 'center', background: 'var(--bg-primary)', padding: '4px', borderRadius: '10px', width: 'fit-content' }}>
                {['Home', 'About', 'Products', 'Blog', 'Contact'].map(item => (
                  <span key={item} style={{ padding: '7px 14px', color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '500', borderRadius: '8px', cursor: 'pointer' }}>{item}</span>
                ))}
              </div>
            </div>
          }
          badLabel="Visual Chaos"
          goodLabel="Gestalt Groups"
        />
      }
      spotlight={
        <SpotlightCard appName="Gestalt Laws" tagline="Closure, similarity, proximity, continuity — the laws your brain runs on." principleTags={['gestalt', 'proximity', 'repetition']}>
          <AnnotationOverlay annotations={annotations}>
            <GestaltMock />
          </AnnotationOverlay>
        </SpotlightCard>
      }
      takeaway={
        <div style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.08))', border: '1px solid rgba(99,102,241,0.25)', borderRadius: 'var(--radius-xl)', padding: '32px 40px', textAlign: 'center' }}>
          <p style={{ fontSize: '24px', fontWeight: '800', letterSpacing: '-0.02em' }}>"The whole is greater than the sum of its parts."</p>
        </div>
      }
    />
  )
}
