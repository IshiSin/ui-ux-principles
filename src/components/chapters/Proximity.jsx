import ChapterLayout from '../shared/ChapterLayout'
import GoodBadToggle from '../shared/GoodBadToggle'
import AnnotationOverlay from '../shared/AnnotationOverlay'
import SpotlightCard from '../shared/SpotlightCard'

const annotations = [
  { id: 'group', x: 3, y: 5, width: 45, height: 55, title: 'Related Items Grouped', description: 'The label, input, and helper text are clustered together. Their proximity tells users they belong to the same concept.' },
  { id: 'space', x: 3, y: 70, width: 94, height: 20, title: 'Inter-Group Space', description: 'More space between form groups than within them. The gaps signal "these are separate things".' },
]

function FormMock() {
  return (
    <div style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', padding: '28px', maxWidth: '380px' }}>
      <h3 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '24px' }}>Contact Us</h3>
      {[{ label: 'Email', hint: 'We\'ll never share your email' }, { label: 'Message', hint: 'Be as detailed as possible' }].map(f => (
        <div key={f.label} style={{ marginBottom: '20px' }}>
          <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '4px' }}>{f.label}</p>
          <div style={{ background: 'var(--bg-primary)', border: '1px solid var(--border)', borderRadius: '6px', padding: '10px 12px', marginBottom: '4px' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Enter {f.label.toLowerCase()}...</span>
          </div>
          <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{f.hint}</p>
        </div>
      ))}
      <button style={{ width: '100%', padding: '12px', background: 'linear-gradient(135deg, var(--accent-start), var(--accent-end))', border: 'none', borderRadius: '8px', color: 'white', fontWeight: '700', cursor: 'pointer' }}>
        Send Message
      </button>
    </div>
  )
}

function PlaceholderPlayground({ title }) {
  return (
    <div style={{ background: 'var(--bg-card)', border: '2px dashed var(--border)', borderRadius: 'var(--radius-lg)', padding: '48px 32px', textAlign: 'center' }}>
      <div style={{ fontSize: '32px', marginBottom: '12px' }}>🔗</div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
        <strong style={{ color: 'var(--text-primary)' }}>{title}</strong> — Interactive playground coming soon
      </p>
    </div>
  )
}

export default function Proximity() {
  return (
    <ChapterLayout
      hero={
        <div style={{ textAlign: 'center', padding: '24px 0' }}>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: '900', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '16px' }}>
            <span className="gradient-text">Proximity</span> is how<br />groups form meaning.
          </h1>
          <p style={{ fontSize: '18px', color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto' }}>
            Things that are close together are perceived as related. Use this to your advantage.
          </p>
        </div>
      }
      playground={<PlaceholderPlayground title="Proximity Playground" />}
      goodBad={
        <GoodBadToggle
          bad={
            <div style={{ padding: '24px', background: 'var(--bg-card)', borderRadius: '12px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {['Email', 'We\'ll keep it private', 'Password', 'At least 8 characters', 'Username', 'Only letters and numbers'].map((item, i) => (
                  <div key={i} style={{ padding: '8px', background: 'var(--bg-primary)', borderRadius: '4px', fontSize: '12px', color: 'var(--text-secondary)' }}>{item}</div>
                ))}
              </div>
            </div>
          }
          good={
            <div style={{ padding: '24px', background: 'var(--bg-card)', borderRadius: '12px' }}>
              {[['Email', 'We\'ll keep it private'], ['Password', 'At least 8 characters'], ['Username', 'Only letters and numbers']].map(([label, hint]) => (
                <div key={label} style={{ marginBottom: '16px' }}>
                  <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '2px' }}>{label}</p>
                  <div style={{ background: 'var(--bg-primary)', border: '1px solid var(--border)', borderRadius: '6px', padding: '8px 12px', marginBottom: '2px' }}>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>{label}...</span>
                  </div>
                  <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{hint}</p>
                </div>
              ))}
            </div>
          }
          badLabel="No Grouping"
          goodLabel="Proper Grouping"
        />
      }
      spotlight={
        <SpotlightCard appName="Form Design" tagline="Proximity makes form fields feel like coherent groups, not scattered elements." principleTags={['proximity', 'alignment', 'whitespace']}>
          <AnnotationOverlay annotations={annotations}>
            <FormMock />
          </AnnotationOverlay>
        </SpotlightCard>
      }
      takeaway={
        <div style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.08))', border: '1px solid rgba(99,102,241,0.25)', borderRadius: 'var(--radius-xl)', padding: '32px 40px', textAlign: 'center' }}>
          <p style={{ fontSize: '24px', fontWeight: '800', letterSpacing: '-0.02em' }}>"Close together means belongs together."</p>
        </div>
      }
    />
  )
}
