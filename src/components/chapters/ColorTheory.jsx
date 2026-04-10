import ChapterLayout from '../shared/ChapterLayout'
import GoodBadToggle from '../shared/GoodBadToggle'
import AnnotationOverlay from '../shared/AnnotationOverlay'
import SpotlightCard from '../shared/SpotlightCard'

const annotations = [
  { id: 'primary', x: 3, y: 5, width: 50, height: 35, title: 'Brand Primary', description: 'The dominant color — used for key actions. Limit to ~10% of the screen for maximum impact.' },
  { id: 'semantic', x: 3, y: 50, width: 94, height: 35, title: 'Semantic Colors', description: 'Green = success, red = error, yellow = warning. These are universal — don\'t reinvent them.' },
]

function ColorMock() {
  return (
    <div style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', padding: '24px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '12px' }}>
      {[
        { name: 'Primary', color: '#6366f1', text: 'white' },
        { name: 'Success', color: '#22c55e', text: 'white' },
        { name: 'Warning', color: '#f59e0b', text: 'white' },
        { name: 'Error', color: '#ef4444', text: 'white' },
        { name: 'Surface', color: '#14141b', text: '#f0f0f5' },
        { name: 'Border', color: '#2a2a35', text: '#f0f0f5' },
        { name: 'Muted', color: '#8888a0', text: '#0a0a0f' },
        { name: 'Background', color: '#0a0a0f', text: '#f0f0f5' },
      ].map(item => (
        <div key={item.name} style={{ background: item.color, borderRadius: '8px', padding: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <p style={{ fontSize: '11px', fontWeight: '700', color: item.text, marginBottom: '4px' }}>{item.name}</p>
          <p style={{ fontSize: '10px', color: item.text, opacity: 0.7 }}>{item.color}</p>
        </div>
      ))}
    </div>
  )
}

function PlaceholderPlayground({ title }) {
  return (
    <div style={{ background: 'var(--bg-card)', border: '2px dashed var(--border)', borderRadius: 'var(--radius-lg)', padding: '48px 32px', textAlign: 'center' }}>
      <div style={{ fontSize: '32px', marginBottom: '12px' }}>🎨</div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
        <strong style={{ color: 'var(--text-primary)' }}>{title}</strong> — Interactive playground coming soon
      </p>
    </div>
  )
}

export default function ColorTheory() {
  return (
    <ChapterLayout
      hero={
        <div style={{ textAlign: 'center', padding: '24px 0' }}>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: '900', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '16px' }}>
            <span className="gradient-text">Color</span> communicates<br />before words do.
          </h1>
          <p style={{ fontSize: '18px', color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto' }}>
            Color evokes emotion, signals meaning, and creates hierarchy — all before users read a single word.
          </p>
        </div>
      }
      playground={<PlaceholderPlayground title="Color Theory Playground" />}
      goodBad={
        <GoodBadToggle
          bad={
            <div style={{ padding: '16px' }}>
              <div style={{ background: '#ff6b35', border: '3px solid #4ecdc4', borderRadius: '12px', padding: '24px' }}>
                <h3 style={{ color: '#ffe66d', fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>Sign Up Today!</h3>
                <p style={{ color: '#ff1493', marginBottom: '16px', fontSize: '14px' }}>Join thousands of users and get access to all features</p>
                <button style={{ background: '#9b59b6', color: '#2ecc71', padding: '10px 20px', border: 'none', borderRadius: '6px', fontWeight: '700', cursor: 'pointer' }}>
                  Get Started
                </button>
              </div>
            </div>
          }
          good={
            <div style={{ padding: '16px' }}>
              <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '24px' }}>
                <h3 style={{ color: 'var(--text-primary)', fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>Sign Up Today</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '16px', fontSize: '14px' }}>Join thousands of users and get access to all features</p>
                <button style={{ background: 'linear-gradient(135deg, var(--accent-start), var(--accent-end))', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '8px', fontWeight: '700', cursor: 'pointer' }}>
                  Get Started
                </button>
              </div>
            </div>
          }
          badLabel="Color Chaos"
          goodLabel="Color Harmony"
        />
      }
      spotlight={
        <SpotlightCard appName="Color Systems" tagline="A disciplined color palette makes the brand instantly recognizable." principleTags={['color', 'contrast', 'hierarchy']}>
          <AnnotationOverlay annotations={annotations}>
            <ColorMock />
          </AnnotationOverlay>
        </SpotlightCard>
      }
      takeaway={
        <div style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.08))', border: '1px solid rgba(99,102,241,0.25)', borderRadius: 'var(--radius-xl)', padding: '32px 40px', textAlign: 'center' }}>
          <p style={{ fontSize: '24px', fontWeight: '800', letterSpacing: '-0.02em' }}>"Use color with purpose, not with abandon."</p>
        </div>
      }
    />
  )
}
