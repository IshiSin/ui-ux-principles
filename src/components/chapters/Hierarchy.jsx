import { useState } from 'react'
import ChapterLayout from '../shared/ChapterLayout'
import GoodBadToggle from '../shared/GoodBadToggle'
import InteractiveSlider from '../shared/InteractiveSlider'
import AnnotationOverlay from '../shared/AnnotationOverlay'
import SpotlightCard from '../shared/SpotlightCard'

// Pyramid visualization
function HierarchyPyramid({ h1Size, h2Size, bodySize, ctaIntensity, spacing }) {
  const layers = [
    { label: 'H1 Heading', relSize: h1Size / 72, color: `rgba(99,102,241,${0.3 + ctaIntensity * 0.007})` },
    { label: 'H2 Subheading', relSize: h2Size / 32, color: `rgba(139,92,246,${0.25 + ctaIntensity * 0.005})` },
    { label: 'Body Copy', relSize: bodySize / 20, color: 'rgba(136,136,160,0.3)' },
    { label: 'Call to Action (CTA) Button', relSize: 0.6, color: `rgba(99,102,241,${0.15 + ctaIntensity * 0.008})` },
    { label: 'Secondary Link', relSize: 0.4, color: 'rgba(136,136,160,0.15)' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', padding: '16px' }}>
      <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
        Reading Order Pyramid
      </p>
      {layers.map((layer, i) => (
        <div
          key={i}
          style={{
            width: `${100 - i * 14}%`,
            height: `${Math.max(24, layer.relSize * 48) * spacing}px`,
            background: layer.color,
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.15s ease',
            border: '1px solid rgba(99,102,241,0.15)',
          }}
        >
          <span style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>{layer.label}</span>
        </div>
      ))}
    </div>
  )
}

// Playground
function HierarchyPlayground() {
  const [h1Size, setH1Size] = useState(48)
  const [h2Size, setH2Size] = useState(22)
  const [bodySize, setBodySize] = useState(16)
  const [ctaIntensity, setCtaIntensity] = useState(70)
  const [spacing, setSpacing] = useState(1)

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
        {/* Preview */}
        <div style={{
          padding: '32px 24px',
          background: 'rgba(255,255,255,0.02)',
          borderRight: '1px solid var(--border)',
        }}>
          <div style={{ marginBottom: `${8 * spacing}px` }}>
            <h1 style={{
              fontSize: `${h1Size}px`,
              fontWeight: '800',
              color: 'var(--text-primary)',
              lineHeight: 1.1,
              marginBottom: `${8 * spacing}px`,
              letterSpacing: '-0.02em',
            }}>
              Design Matters
            </h1>
            <p style={{
              fontSize: `${h2Size}px`,
              color: 'var(--text-secondary)',
              fontWeight: '400',
              marginBottom: `${16 * spacing}px`,
            }}>
              Create interfaces that delight users
            </p>
            <p style={{
              fontSize: `${bodySize}px`,
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
              marginBottom: `${20 * spacing}px`,
              maxWidth: '320px',
            }}>
              Good hierarchy guides the eye. Users should know exactly where to look first, second, and last.
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: `${12 * spacing}px`, flexWrap: 'wrap' }}>
            <button style={{
              padding: '12px 24px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              fontSize: `${Math.max(12, bodySize - 2)}px`,
              fontWeight: '700',
              background: `linear-gradient(135deg,
                hsl(${237 + ctaIntensity * 0.2}deg, ${ctaIntensity}%, ${50 - ctaIntensity * 0.1}%),
                hsl(${264 + ctaIntensity * 0.2}deg, ${ctaIntensity}%, ${50 - ctaIntensity * 0.1}%))`,
              color: ctaIntensity > 30 ? 'white' : 'var(--text-secondary)',
            }}>
              Get Started
            </button>
            <a href="#" style={{
              fontSize: `${Math.max(11, bodySize - 3)}px`,
              color: 'var(--text-secondary)',
              textDecoration: 'underline',
            }}>
              Learn more
            </a>
          </div>
        </div>

        {/* Pyramid */}
        <HierarchyPyramid
          h1Size={h1Size}
          h2Size={h2Size}
          bodySize={bodySize}
          ctaIntensity={ctaIntensity}
          spacing={spacing}
        />
      </div>

      {/* Sliders */}
      <div style={{ padding: '24px', borderTop: '1px solid var(--border)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 24px' }}>
          <InteractiveSlider label="Heading size" min={24} max={72} value={h1Size} onChange={setH1Size} sweetSpotMin={40} sweetSpotMax={60} unit="px" />
          <InteractiveSlider label="Subheading size" min={14} max={32} value={h2Size} onChange={setH2Size} sweetSpotMin={18} sweetSpotMax={26} unit="px" />
          <InteractiveSlider label="Body size" min={12} max={20} value={bodySize} onChange={setBodySize} sweetSpotMin={15} sweetSpotMax={18} unit="px" />
          <InteractiveSlider label="CTA vibrancy" min={0} max={100} value={ctaIntensity} onChange={setCtaIntensity} sweetSpotMin={60} sweetSpotMax={85} unit="%" />
          <InteractiveSlider label="Spacing multiplier" min={0.5} max={2} value={spacing} onChange={setSpacing} sweetSpotMin={0.9} sweetSpotMax={1.4} unit="x" />
        </div>
      </div>
    </div>
  )
}

// Bad pricing card: everything same
function BadPricingCard() {
  return (
    <div style={{
      background: '#1a1a24',
      border: '1px solid #2a2a35',
      borderRadius: '12px',
      padding: '24px',
      maxWidth: '280px',
    }}>
      <p style={{ fontSize: '16px', fontWeight: '400', color: '#ccc', marginBottom: '8px' }}>Pro Plan</p>
      <p style={{ fontSize: '16px', fontWeight: '400', color: '#ccc', marginBottom: '8px' }}>$29/month</p>
      <p style={{ fontSize: '16px', fontWeight: '400', color: '#ccc', marginBottom: '8px' }}>Unlimited projects</p>
      <p style={{ fontSize: '16px', fontWeight: '400', color: '#ccc', marginBottom: '8px' }}>Priority support</p>
      <p style={{ fontSize: '16px', fontWeight: '400', color: '#ccc', marginBottom: '8px' }}>Custom domain</p>
      <button style={{
        width: '100%',
        padding: '10px',
        background: '#2a2a35',
        border: '1px solid #3a3a45',
        borderRadius: '6px',
        color: '#ccc',
        fontSize: '16px',
        fontWeight: '400',
        cursor: 'pointer',
      }}>Get started</button>
    </div>
  )
}

// Good pricing card: clear hierarchy
function GoodPricingCard() {
  return (
    <div style={{
      background: '#14141b',
      border: '1px solid rgba(99,102,241,0.3)',
      borderRadius: '12px',
      padding: '28px',
      maxWidth: '280px',
    }}>
      <p style={{ fontSize: '12px', fontWeight: '700', letterSpacing: '0.1em', color: 'var(--accent-start)', textTransform: 'uppercase', marginBottom: '8px' }}>Pro Plan</p>
      <div style={{ marginBottom: '20px' }}>
        <span style={{ fontSize: '40px', fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '-0.03em' }}>$29</span>
        <span style={{ fontSize: '14px', color: 'var(--text-secondary)', marginLeft: '4px' }}>/month</span>
      </div>
      <div style={{ marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {['Unlimited projects', 'Priority support', 'Custom domain'].map(f => (
          <p key={f} style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: 'var(--success)', fontSize: '14px' }}>✓</span> {f}
          </p>
        ))}
      </div>
      <button style={{
        width: '100%',
        padding: '12px',
        background: 'linear-gradient(135deg, var(--accent-start), var(--accent-end))',
        border: 'none',
        borderRadius: '8px',
        color: 'white',
        fontSize: '14px',
        fontWeight: '700',
        cursor: 'pointer',
      }}>Get Started →</button>
    </div>
  )
}

const stripeAnnotations = [
  {
    id: 'headline',
    x: 2, y: 8, width: 60, height: 28,
    title: 'Primary Headline',
    description: 'Largest element on the page. ~48px bold. Your eye lands here first — unavoidable.'
  },
  {
    id: 'subtitle',
    x: 2, y: 42, width: 55, height: 18,
    title: 'Supporting Subtitle',
    description: '18px gray text. Softer weight and color create secondary tier. Explains without competing.'
  },
  {
    id: 'cta',
    x: 2, y: 68, width: 35, height: 16,
    title: 'Primary CTA',
    description: 'High-contrast green. Only one primary CTA. Contrast + color make it the third stop.'
  }
]

// Stripe-like spotlight mock
function StripeMock() {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #0a0a14 0%, #0f0a20 100%)',
      borderRadius: 'var(--radius-lg)',
      padding: '48px 40px',
      position: 'relative',
      overflow: 'hidden',
      minHeight: '260px',
    }}>
      {/* Abstract background shapes */}
      <div style={{
        position: 'absolute', right: '-40px', top: '-40px',
        width: '260px', height: '260px',
        background: 'radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)',
        borderRadius: '50%',
      }} />
      <h2 style={{ fontSize: '42px', fontWeight: '800', color: 'var(--text-primary)', lineHeight: 1.1, marginBottom: '14px', letterSpacing: '-0.03em', maxWidth: '500px' }}>
        Financial infrastructure for the internet
      </h2>
      <p style={{ fontSize: '18px', color: 'var(--text-secondary)', marginBottom: '28px', maxWidth: '420px' }}>
        Millions of businesses use Stripe to accept payments and grow globally.
      </p>
      <div style={{ display: 'flex', gap: '12px' }}>
        <button style={{
          padding: '13px 24px',
          background: '#635bff',
          border: 'none',
          borderRadius: '8px',
          color: 'white',
          fontWeight: '700',
          fontSize: '15px',
          cursor: 'pointer',
        }}>Start now →</button>
        <button style={{
          padding: '13px 24px',
          background: 'transparent',
          border: '1px solid rgba(255,255,255,0.2)',
          borderRadius: '8px',
          color: 'var(--text-primary)',
          fontWeight: '500',
          fontSize: '15px',
          cursor: 'pointer',
        }}>Talk to sales</button>
      </div>
    </div>
  )
}

export default function Hierarchy() {
  return (
    <ChapterLayout
      hero={
        <div style={{ textAlign: 'center', padding: '24px 0' }}>
          <h1 style={{
            fontSize: 'clamp(32px, 5vw, 56px)',
            fontWeight: '900',
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            marginBottom: '16px',
          }}>
            <span className="gradient-text">Hierarchy</span> tells the user<br />
            what to look at first, second, and last.
          </h1>
          <p style={{ fontSize: '18px', color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto' }}>
            Without visual hierarchy, everything competes for attention — which means nothing wins.
          </p>
        </div>
      }
      playground={<HierarchyPlayground />}
      goodBad={
        <GoodBadToggle
          bad={
            <div style={{ padding: '24px', display: 'flex', justifyContent: 'center' }}>
              <BadPricingCard />
            </div>
          }
          good={
            <div style={{ padding: '24px', display: 'flex', justifyContent: 'center' }}>
              <GoodPricingCard />
            </div>
          }
          badLabel="No Hierarchy"
          goodLabel="Clear Hierarchy"
        />
      }
      spotlight={
        <SpotlightCard
          appName="Stripe"
          tagline="A masterclass in visual hierarchy — three tiers, instantly clear."
          principleTags={['hierarchy', 'contrast', 'whitespace']}
        >
          <AnnotationOverlay annotations={stripeAnnotations}>
            <StripeMock />
          </AnnotationOverlay>
        </SpotlightCard>
      }
      takeaway={
        <div style={{
          background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.08))',
          border: '1px solid rgba(99,102,241,0.25)',
          borderRadius: 'var(--radius-xl)',
          padding: '32px 40px',
          textAlign: 'center',
        }}>
          <p style={{ fontSize: '24px', fontWeight: '800', letterSpacing: '-0.02em' }}>
            "If everything is bold, nothing is bold."
          </p>
        </div>
      }
    />
  )
}
