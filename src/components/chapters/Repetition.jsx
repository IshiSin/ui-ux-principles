import ChapterLayout from '../shared/ChapterLayout'
import GoodBadToggle from '../shared/GoodBadToggle'
import AnnotationOverlay from '../shared/AnnotationOverlay'
import SpotlightCard from '../shared/SpotlightCard'

const annotations = [
  { id: 'cards', x: 3, y: 5, width: 94, height: 60, title: 'Repeated Card Pattern', description: 'Every card shares the same structure. Users learn the pattern once and scan all cards instantly.' },
  { id: 'cta', x: 3, y: 72, width: 40, height: 22, title: 'Consistent CTA Style', description: 'All action buttons use the same styling. Consistency builds a mental model: "This is how buttons look here."' },
]

function ConsistencyMock() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', padding: '16px', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)' }}>
      {['Design Systems', 'Color Theory', 'Typography'].map((title, i) => (
        <div key={title} style={{ background: 'var(--bg-primary)', border: '1px solid var(--border)', borderRadius: '10px', padding: '16px' }}>
          <div style={{ height: '64px', borderRadius: '8px', marginBottom: '12px', background: `linear-gradient(135deg, hsl(${230 + i * 20}deg, 80%, 40%), hsl(${250 + i * 20}deg, 80%, 55%))` }} />
          <p style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>{title}</p>
          <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '12px', lineHeight: 1.5 }}>A consistent component feels familiar immediately.</p>
          <button style={{ width: '100%', padding: '7px', background: 'linear-gradient(135deg, var(--accent-start), var(--accent-end))', border: 'none', borderRadius: '6px', color: 'white', fontSize: '12px', fontWeight: '700', cursor: 'pointer' }}>
            Learn →
          </button>
        </div>
      ))}
    </div>
  )
}

function PlaceholderPlayground({ title }) {
  return (
    <div style={{ background: 'var(--bg-card)', border: '2px dashed var(--border)', borderRadius: 'var(--radius-lg)', padding: '48px 32px', textAlign: 'center' }}>
      <div style={{ fontSize: '32px', marginBottom: '12px' }}>♻️</div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
        <strong style={{ color: 'var(--text-primary)' }}>{title}</strong> — Interactive playground coming soon
      </p>
    </div>
  )
}

export default function Repetition() {
  return (
    <ChapterLayout
      hero={
        <div style={{ textAlign: 'center', padding: '24px 0' }}>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: '900', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '16px' }}>
            <span className="gradient-text">Repetition</span> creates<br />consistency and trust.
          </h1>
          <p style={{ fontSize: '18px', color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto' }}>
            Repeat visual elements throughout your design to create unity and let users learn your patterns.
          </p>
        </div>
      }
      playground={<PlaceholderPlayground title="Consistency Playground" />}
      goodBad={
        <GoodBadToggle
          bad={
            <div style={{ padding: '16px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {[
                { color: '#ef4444', radius: '0', font: '12px' },
                { color: '#22c55e', radius: '20px', font: '16px' },
                { color: '#f59e0b', radius: '8px', font: '14px' },
                { color: '#6366f1', radius: '4px', font: '11px' },
              ].map((s, i) => (
                <button key={i} style={{ padding: '10px', background: s.color, border: 'none', borderRadius: s.radius, color: 'white', fontSize: s.font, cursor: 'pointer', fontWeight: '600' }}>
                  Action {i + 1}
                </button>
              ))}
            </div>
          }
          good={
            <div style={{ padding: '16px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {['Action 1', 'Action 2', 'Action 3', 'Action 4'].map(label => (
                <button key={label} style={{ padding: '10px', background: 'linear-gradient(135deg, var(--accent-start), var(--accent-end))', border: 'none', borderRadius: '8px', color: 'white', fontSize: '14px', cursor: 'pointer', fontWeight: '700' }}>
                  {label}
                </button>
              ))}
            </div>
          }
          badLabel="Inconsistent Buttons"
          goodLabel="Consistent Buttons"
        />
      }
      spotlight={
        <SpotlightCard appName="Design Systems" tagline="The best product teams build a design system so repetition is automatic." principleTags={['repetition', 'alignment', 'hierarchy']}>
          <AnnotationOverlay annotations={annotations}>
            <ConsistencyMock />
          </AnnotationOverlay>
        </SpotlightCard>
      }
      takeaway={
        <div style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.08))', border: '1px solid rgba(99,102,241,0.25)', borderRadius: 'var(--radius-xl)', padding: '32px 40px', textAlign: 'center' }}>
          <p style={{ fontSize: '24px', fontWeight: '800', letterSpacing: '-0.02em' }}>"Consistency is the sign of a mature design."</p>
        </div>
      }
    />
  )
}
