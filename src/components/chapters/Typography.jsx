import { useState } from 'react'
import ChapterLayout from '../shared/ChapterLayout'
import GoodBadToggle from '../shared/GoodBadToggle'
import AnnotationOverlay from '../shared/AnnotationOverlay'
import SpotlightCard from '../shared/SpotlightCard'

const fontPairings = [
  {
    id: 'serif-sans',
    label: 'Serif + Sans',
    heading: 'Georgia, serif',
    body: 'Inter, sans-serif',
    desc: 'Classic editorial pairing — trustworthy headings, clean body'
  },
  {
    id: 'sans-sans',
    label: 'Sans + Sans',
    heading: "'Inter', sans-serif",
    body: 'Inter, sans-serif',
    desc: 'Modern, minimal — vary weight to create contrast'
  },
  {
    id: 'mono-sans',
    label: 'Mono + Sans',
    heading: "'Courier New', monospace",
    body: 'Inter, sans-serif',
    desc: 'Technical / hacker aesthetic with readability'
  },
  {
    id: 'display-sans',
    label: 'Display + Sans',
    heading: "'Georgia', serif",
    body: 'Inter, sans-serif',
    desc: 'High impact headlines, comfortable reading'
  },
]

function TypographyPlayground() {
  const [pairing, setPairing] = useState('serif-sans')
  const [lineHeight, setLineHeight] = useState(1.7)
  const [letterSpacing, setLetterSpacing] = useState(0)
  const [paraWidth, setParaWidth] = useState(620)

  const pair = fontPairings.find(p => p.id === pairing)
  const charsPerLine = Math.round(paraWidth / 8.5)
  const inSweet = charsPerLine >= 45 && charsPerLine <= 75

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
    }}>
      {/* Font pairing buttons */}
      <div style={{
        padding: '20px 24px',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        gap: '8px',
        flexWrap: 'wrap',
      }}>
        {fontPairings.map(p => (
          <button
            key={p.id}
            onClick={() => setPairing(p.id)}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: `1px solid ${pairing === p.id ? 'var(--accent-start)' : 'var(--border)'}`,
              background: pairing === p.id ? 'rgba(99,102,241,0.1)' : 'transparent',
              color: pairing === p.id ? 'var(--accent-start)' : 'var(--text-secondary)',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: '600',
              transition: 'all 0.15s ease',
            }}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Preview */}
      <div style={{ padding: '32px 24px', background: 'rgba(255,255,255,0.02)', overflowX: 'auto' }}>
        <div style={{ maxWidth: `${paraWidth}px`, margin: '0 auto', transition: 'max-width 0.15s ease', position: 'relative' }}>
          {/* Width indicator */}
          <div style={{
            position: 'absolute',
            right: '-120px',
            top: '0',
            fontSize: '11px',
            color: inSweet ? 'var(--success)' : 'var(--warning)',
            fontWeight: '600',
            width: '110px',
            textAlign: 'right',
          }}>
            ~{charsPerLine} chars/line
            <br />
            {inSweet ? '✓ Sweet zone' : '⚠ Adjust width'}
          </div>

          <h1 style={{
            fontFamily: pair.heading,
            fontSize: '32px',
            fontWeight: '700',
            color: 'var(--text-primary)',
            lineHeight: Math.max(1.1, lineHeight - 0.3),
            letterSpacing: `${letterSpacing}em`,
            marginBottom: '16px',
            transition: 'all 0.15s ease',
          }}>
            The Typography Issue
          </h1>
          <p style={{
            fontFamily: pair.body,
            fontSize: '17px',
            color: 'var(--text-secondary)',
            lineHeight,
            letterSpacing: `${letterSpacing * 0.5}em`,
            marginBottom: '16px',
            transition: 'all 0.15s ease',
          }}>
            Typography is the art and technique of arranging type to make written language legible, readable, and appealing. The arrangement of type involves selecting typefaces, point sizes, line lengths, line-spacing, and letter-spacing.
          </p>
          <p style={{
            fontFamily: pair.body,
            fontSize: '17px',
            color: 'var(--text-secondary)',
            lineHeight,
            letterSpacing: `${letterSpacing * 0.5}em`,
            transition: 'all 0.15s ease',
          }}>
            Good typography enhances comprehension and creates mood. The best typography is nearly invisible — readers absorb the content without noticing the letters.
          </p>
        </div>
      </div>

      {/* Sliders */}
      <div style={{ padding: '24px', borderTop: '1px solid var(--border)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 24px' }}>
        <div>
          <label style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '500', display: 'block', marginBottom: '8px' }}>
            Line height
            <span style={{ float: 'right', color: 'var(--accent-start)', fontWeight: '700' }}>{lineHeight.toFixed(1)}</span>
          </label>
          <input type="range" min={1.2} max={2.0} step={0.05} value={lineHeight}
            onChange={e => setLineHeight(Number(e.target.value))} style={{ width: '100%', marginBottom: '16px' }} />
        </div>
        <div>
          <label style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '500', display: 'block', marginBottom: '8px' }}>
            Letter spacing
            <span style={{ float: 'right', color: 'var(--accent-start)', fontWeight: '700' }}>{letterSpacing.toFixed(2)}em</span>
          </label>
          <input type="range" min={-0.02} max={0.1} step={0.005} value={letterSpacing}
            onChange={e => setLetterSpacing(Number(e.target.value))} style={{ width: '100%', marginBottom: '16px' }} />
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '500', display: 'block', marginBottom: '8px' }}>
            Paragraph width
            <span style={{ float: 'right', color: inSweet ? 'var(--success)' : 'var(--accent-start)', fontWeight: '700' }}>{paraWidth}px</span>
          </label>
          <input type="range" min={300} max={900} step={10} value={paraWidth}
            onChange={e => setParaWidth(Number(e.target.value))} style={{ width: '100%' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
            <span style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>300px</span>
            <span style={{ fontSize: '10px', color: 'var(--success)', fontWeight: '600' }}>Sweet spot: 45–75 chars/line</span>
            <span style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>900px</span>
          </div>
        </div>
      </div>
    </div>
  )
}

const typAnnotations = [
  {
    id: 'heading',
    x: 2, y: 5, width: 80, height: 20,
    title: 'Display Heading',
    description: 'Large, tight tracking, high weight. Creates visual impact and clear hierarchy entry point.'
  },
  {
    id: 'body',
    x: 2, y: 35, width: 85, height: 50,
    title: 'Body Type',
    description: '16–18px, generous line-height (1.6–1.8). The comfortable reading range scientifically proven to reduce eye strain.'
  }
]

function MediumMock() {
  return (
    <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '40px 48px' }}>
      <p style={{ fontSize: '12px', color: '#6366f1', fontWeight: '700', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '12px' }}>
        Design · 8 min read
      </p>
      <h1 style={{ fontFamily: 'Georgia, serif', fontSize: '36px', fontWeight: '700', color: '#111', lineHeight: 1.2, marginBottom: '16px', letterSpacing: '-0.01em' }}>
        Why Typography Is the Most Underrated Design Skill
      </h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px', paddingBottom: '28px', borderBottom: '1px solid #e5e5e5' }}>
        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} />
        <div>
          <p style={{ fontSize: '14px', fontWeight: '600', color: '#111' }}>Alex Rivers</p>
          <p style={{ fontSize: '12px', color: '#888' }}>Apr 9, 2026</p>
        </div>
      </div>
      <p style={{ fontFamily: 'Georgia, serif', fontSize: '20px', color: '#333', lineHeight: 1.7, marginBottom: '20px' }}>
        Most designers learn color theory, layout, and spacing — but typography is often treated as an afterthought. That's a mistake.
      </p>
      <p style={{ fontSize: '16px', color: '#555', lineHeight: 1.75, maxWidth: '620px' }}>
        When typography is wrong, readers struggle without knowing why. The right typeface at the right size creates trust, sets mood, and guides the eye — all without being noticed.
      </p>
    </div>
  )
}

export default function Typography() {
  return (
    <ChapterLayout
      hero={
        <div style={{ textAlign: 'center', padding: '24px 0' }}>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: '900', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '16px' }}>
            <span className="gradient-text">Typography</span> is the invisible<br />architecture of reading.
          </h1>
          <p style={{ fontSize: '18px', color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto' }}>
            The best typography goes unnoticed — but its absence is immediately felt.
          </p>
        </div>
      }
      playground={<TypographyPlayground />}
      goodBad={
        <GoodBadToggle
          bad={
            <div style={{ padding: '16px' }}>
              <div style={{ background: '#1a1a24', borderRadius: '12px', padding: '24px', maxWidth: '480px' }}>
                <p style={{ fontFamily: 'Comic Sans MS, cursive', fontSize: '22px', color: 'var(--text-primary)', marginBottom: '8px' }}>THE BLOG POST TITLE!!!</p>
                <p style={{ fontFamily: 'Times New Roman, serif', fontSize: '11px', color: 'var(--text-secondary)', lineHeight: 1.2 }}>
                  Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
              </div>
            </div>
          }
          good={
            <div style={{ padding: '16px' }}>
              <div style={{ background: '#14141b', borderRadius: '12px', padding: '32px', maxWidth: '480px', border: '1px solid var(--border)' }}>
                <p style={{ fontFamily: 'Georgia, serif', fontSize: '26px', fontWeight: '700', color: 'var(--text-primary)', lineHeight: 1.2, marginBottom: '14px', letterSpacing: '-0.01em' }}>The Blog Post Title</p>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.75, maxWidth: '400px' }}>
                  Carefully chosen type at comfortable sizes, with generous line-height and an optimal paragraph width. The reader doesn't notice — they just enjoy the content.
                </p>
              </div>
            </div>
          }
          badLabel="Type Chaos"
          goodLabel="Typographic Harmony"
        />
      }
      spotlight={
        <SpotlightCard
          appName="Medium / Editorial"
          tagline="Medium's typography system is studied by designers worldwide for its readability."
          principleTags={['typography', 'whitespace', 'hierarchy']}
        >
          <AnnotationOverlay annotations={typAnnotations}>
            <MediumMock />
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
            "Good typography is felt, not read."
          </p>
        </div>
      }
    />
  )
}
