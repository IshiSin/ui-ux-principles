import { useState } from 'react'
import ChapterLayout from '../shared/ChapterLayout'
import GoodBadToggle from '../shared/GoodBadToggle'
import AnnotationOverlay from '../shared/AnnotationOverlay'
import SpotlightCard from '../shared/SpotlightCard'

// Relative luminance from hex
function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return { r, g, b }
}

function relativeLuminance({ r, g, b }) {
  const toLinear = c => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  }
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b)
}

function contrastRatio(hex1, hex2) {
  const L1 = relativeLuminance(hexToRgb(hex1))
  const L2 = relativeLuminance(hexToRgb(hex2))
  const lighter = Math.max(L1, L2)
  const darker = Math.min(L1, L2)
  return (lighter + 0.05) / (darker + 0.05)
}

function ContrastPlayground() {
  const [textColor, setTextColor] = useState('#8888A0')
  const [bgColor, setBgColor] = useState('#14141B')
  const [btnColor, setBtnColor] = useState('#6366F1')

  const textBgRatio = contrastRatio(textColor, bgColor).toFixed(2)
  const btnTextRatio = contrastRatio('#ffffff', btnColor).toFixed(2)

  const getGrade = (ratio) => {
    if (ratio >= 7) return { label: 'AAA', color: '#22c55e' }
    if (ratio >= 4.5) return { label: 'AA', color: '#22c55e' }
    if (ratio >= 3) return { label: 'AA Large', color: '#f59e0b' }
    return { label: 'Fail', color: '#ef4444' }
  }

  const textGrade = getGrade(Number(textBgRatio))
  const btnGrade = getGrade(Number(btnTextRatio))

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
          padding: '32px 28px',
          background: bgColor,
          borderRight: '1px solid var(--border)',
          minHeight: '220px',
          transition: 'background 0.2s ease',
        }}>
          <h2 style={{ fontSize: '22px', fontWeight: '700', color: textColor, marginBottom: '10px', transition: 'color 0.2s ease' }}>
            Design for Everyone
          </h2>
          <p style={{ fontSize: '15px', color: textColor, lineHeight: 1.6, marginBottom: '20px', transition: 'color 0.2s ease', opacity: 0.8 }}>
            Contrast is not just aesthetic — it's about accessibility. 1 in 12 men have some form of color vision deficiency.
          </p>
          <button style={{
            padding: '11px 22px',
            background: btnColor,
            border: 'none',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '700',
            fontSize: '14px',
            cursor: 'pointer',
            transition: 'background 0.2s ease',
          }}>
            Learn More
          </button>
        </div>

        {/* Ratios */}
        <div style={{ padding: '28px' }}>
          <div style={{ marginBottom: '20px' }}>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '8px' }}>Text / Background</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-primary)' }}>
                {textBgRatio}:1
              </span>
              <span style={{
                padding: '3px 8px',
                borderRadius: '4px',
                fontSize: '12px',
                fontWeight: '700',
                background: `${textGrade.color}20`,
                color: textGrade.color,
              }}>
                {textGrade.label}
              </span>
            </div>
            <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '4px' }}>
              Need ≥ 4.5 for AA normal text
            </p>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '8px' }}>White / Button</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-primary)' }}>
                {btnTextRatio}:1
              </span>
              <span style={{
                padding: '3px 8px',
                borderRadius: '4px',
                fontSize: '12px',
                fontWeight: '700',
                background: `${btnGrade.color}20`,
                color: btnGrade.color,
              }}>
                {btnGrade.label}
              </span>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
            <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '12px', fontWeight: '600' }}>WCAG Guidelines</p>
            {[
              { label: 'AA Normal Text', min: '4.5:1' },
              { label: 'AA Large Text', min: '3:1' },
              { label: 'AAA Normal Text', min: '7:1' },
            ].map(g => (
              <div key={g.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{g.label}</span>
                <span style={{ fontSize: '11px', color: 'var(--text-primary)', fontWeight: '600' }}>{g.min}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Color pickers */}
      <div style={{
        padding: '20px 28px',
        borderTop: '1px solid var(--border)',
        display: 'flex',
        gap: '24px',
        flexWrap: 'wrap',
      }}>
        {[
          { label: 'Text color', value: textColor, onChange: setTextColor },
          { label: 'Background', value: bgColor, onChange: setBgColor },
          { label: 'Button color', value: btnColor, onChange: setBtnColor },
        ].map(item => (
          <label key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
            <input
              type="color"
              value={item.value}
              onChange={e => item.onChange(e.target.value)}
              style={{ width: '36px', height: '36px', borderRadius: '6px', border: 'none', cursor: 'pointer', padding: '2px' }}
            />
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{item.label}</span>
            <code style={{ fontSize: '11px', color: 'var(--text-primary)', background: 'var(--bg-primary)', padding: '2px 6px', borderRadius: '4px' }}>
              {item.value}
            </code>
          </label>
        ))}
      </div>
    </div>
  )
}

const accessAnnotations = [
  {
    id: 'text',
    x: 5, y: 5, width: 90, height: 40,
    title: 'Low Contrast Text',
    description: 'Gray text on dark background fails WCAG AA. Many users, especially in bright light or with visual impairments, can\'t read this.'
  },
  {
    id: 'btn',
    x: 5, y: 60, width: 50, height: 25,
    title: 'Button Contrast',
    description: 'CTA buttons need at least 3:1 contrast with background to be perceivable, and 4.5:1 for the text within.'
  }
]

function AccessibilityMock() {
  return (
    <div style={{
      background: '#1a1a24',
      borderRadius: 'var(--radius-lg)',
      padding: '32px',
      minHeight: '180px',
    }}>
      <p style={{ fontSize: '16px', color: '#555', marginBottom: '12px' }}>Welcome back!</p>
      <p style={{ fontSize: '14px', color: '#444', lineHeight: 1.6, marginBottom: '20px' }}>
        This text is very hard to read. The contrast ratio is below 2:1 — far below the required 4.5:1.
      </p>
      <button style={{
        padding: '10px 20px',
        background: '#2a3a6a',
        border: 'none',
        borderRadius: '6px',
        color: '#3a5a9a',
        cursor: 'pointer',
        fontSize: '14px',
      }}>
        Submit
      </button>
    </div>
  )
}

export default function Contrast() {
  return (
    <ChapterLayout
      hero={
        <div style={{ textAlign: 'center', padding: '24px 0' }}>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: '900', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '16px' }}>
            <span className="gradient-text">Contrast</span> makes the<br />
            invisible visible.
          </h1>
          <p style={{ fontSize: '18px', color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto' }}>
            Low contrast isn't just ugly — it excludes users. Accessibility starts with contrast.
          </p>
        </div>
      }
      playground={<ContrastPlayground />}
      goodBad={
        <GoodBadToggle
          bad={
            <div style={{ padding: '16px' }}>
              <div style={{ background: '#1a1a24', borderRadius: '12px', padding: '28px', maxWidth: '360px' }}>
                <p style={{ color: '#555', fontSize: '14px', marginBottom: '8px' }}>Username</p>
                <div style={{ background: '#222', border: '1px solid #333', borderRadius: '6px', padding: '10px', marginBottom: '16px' }}>
                  <span style={{ color: '#555', fontSize: '14px' }}>Enter your username</span>
                </div>
                <button style={{ background: '#2a2a3a', border: 'none', borderRadius: '8px', padding: '11px 22px', color: '#4a4a6a', cursor: 'pointer', fontSize: '14px' }}>
                  Log In
                </button>
              </div>
            </div>
          }
          good={
            <div style={{ padding: '16px' }}>
              <div style={{ background: '#14141b', borderRadius: '12px', padding: '28px', maxWidth: '360px', border: '1px solid var(--border)' }}>
                <p style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Username</p>
                <div style={{ background: 'var(--bg-primary)', border: '1px solid var(--border)', borderRadius: '6px', padding: '10px', marginBottom: '16px' }}>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Enter your username</span>
                </div>
                <button style={{ background: 'linear-gradient(135deg, var(--accent-start), var(--accent-end))', border: 'none', borderRadius: '8px', padding: '11px 22px', color: 'white', cursor: 'pointer', fontSize: '14px', fontWeight: '700' }}>
                  Log In
                </button>
              </div>
            </div>
          }
          badLabel="Low Contrast"
          goodLabel="WCAG AA Pass"
        />
      }
      spotlight={
        <SpotlightCard
          appName="Contrast Accessibility"
          tagline="Good contrast isn't optional — it's a legal requirement in many countries."
          principleTags={['contrast', 'feedback', 'hierarchy']}
        >
          <AnnotationOverlay annotations={accessAnnotations}>
            <AccessibilityMock />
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
            "If users have to squint, you've already failed."
          </p>
        </div>
      }
    />
  )
}
