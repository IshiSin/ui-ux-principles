import { useState } from 'react'
import { motion } from 'framer-motion'
import ChapterLayout from '../shared/ChapterLayout'
import GoodBadToggle from '../shared/GoodBadToggle'
import AnnotationOverlay from '../shared/AnnotationOverlay'
import SpotlightCard from '../shared/SpotlightCard'

// ─── Font Guide Data ────────────────────────────────────────────────────────

const fontCategories = [
  {
    id: 'serif',
    name: 'Serif',
    glyph: 'Aa',
    style: { fontFamily: 'Georgia, serif' },
    personality: 'Trustworthy · Classic · Editorial',
    accent: '#F59E0B',
    examples: ['Georgia', 'Playfair Display', 'Merriweather', 'EB Garamond', 'Lora'],
    use: [
      'Longform articles, blogs, and essays',
      'Publishing, journalism, and editorial brands',
      'Legal, finance, and academic institutions',
      'Premium and luxury products',
    ],
    avoid: [
      'Dashboard and product UIs',
      'Mobile-first apps with dense information',
      'Developer tools and CLIs',
      'Very small sizes (under 14px on screen)',
    ],
    tip: 'Serif fonts have small decorative strokes ("serifs") at the ends of letterforms. They slow the eye slightly — which is actually good for sustained reading. On screen, prefer modern optical serifs like Merriweather or Lora over old print serifs like Times New Roman.',
  },
  {
    id: 'sans',
    name: 'Sans-serif',
    glyph: 'Aa',
    style: { fontFamily: 'Inter, system-ui, sans-serif' },
    personality: 'Clean · Modern · Versatile',
    accent: '#6366F1',
    examples: ['Inter', 'DM Sans', 'Plus Jakarta Sans', 'Roboto', 'SF Pro'],
    use: [
      'Product and app UI — the default choice',
      'Dashboards, SaaS, and data-heavy interfaces',
      'Body text on screens of any size',
      'Startups and tech-forward brands',
    ],
    avoid: [
      'Print editorial that needs personality',
      'Luxury brands wanting gravitas (serif works better)',
      'Any context requiring strong brand differentiation (sans can feel generic)',
    ],
    tip: 'Sans-serifs are the workhorse of digital design. Inter is essentially the default — but that\'s also its weakness. If your brand needs a distinct voice, consider a characterful sans like Plus Jakarta Sans or DM Sans, which have subtle personality while staying highly legible.',
  },
  {
    id: 'mono',
    name: 'Monospace',
    glyph: '01',
    style: { fontFamily: "'Courier New', Courier, monospace" },
    personality: 'Technical · Precise · Hacker',
    accent: '#22C55E',
    examples: ['JetBrains Mono', 'Fira Code', 'IBM Plex Mono', 'Geist Mono', 'Cascadia Code'],
    use: [
      'Code blocks and technical documentation',
      'Terminal, CLI, and developer tool UIs',
      'Displaying prices, IDs, or tabular numbers',
      'Adding a hacker/tech aesthetic as an accent',
    ],
    avoid: [
      'General body text (fatiguing to read at length)',
      'Headlines for non-technical brands',
      'Small UI labels (poor readability)',
      'Paragraph text in marketing material',
    ],
    tip: 'Every character in a monospace font takes equal width. This is essential for code alignment. As a design choice outside of code, it signals precision and technicality. JetBrains Mono and Geist Mono are modern choices with ligatures — Courier is what you use when you want to evoke a typewriter, not a terminal.',
  },
  {
    id: 'display',
    name: 'Display',
    glyph: 'BIG',
    style: { fontFamily: 'Impact, "Arial Black", sans-serif', letterSpacing: '-0.02em' },
    personality: 'Bold · Impactful · Expressive',
    accent: '#EF4444',
    examples: ['Bebas Neue', 'Oswald', 'Raleway', 'Archivo Black', 'Anton'],
    use: [
      'Hero headlines and above-the-fold statements',
      'Marketing campaigns, posters, and banners',
      'Brand manifestos and landing page punches',
      'Pull quotes and editorial callouts',
    ],
    avoid: [
      'Body text — they become unreadable at paragraph length',
      'Any size under ~24px',
      'UI navigation, buttons, or labels',
      'Contexts needing warmth or approachability',
    ],
    tip: 'Display fonts are designed to be seen at large sizes — they often break down at small ones. Use them for a single headline statement, then switch to a neutral sans for everything else. The contrast between an expressive display font and a clean body font is itself a design technique.',
  },
  {
    id: 'script',
    name: 'Script',
    glyph: 'Aa',
    style: { fontFamily: 'cursive', fontStyle: 'italic' },
    personality: 'Personal · Elegant · Handcrafted',
    accent: '#EC4899',
    examples: ['Pacifico', 'Dancing Script', 'Great Vibes', 'Satisfy', 'Allura'],
    use: [
      'Brand signatures and wordmarks',
      'Wedding, event, and celebration materials',
      'Single accent words in an otherwise clean design',
      'Artisan, handmade, and boutique brand identities',
    ],
    avoid: [
      'Body text — illegible at reading length',
      'UI labels, buttons, and navigation',
      'Anything under ~24px',
      'B2B, enterprise, or technical products',
    ],
    tip: 'Script fonts are the most misused category. They signal personality and handcraft beautifully — but only as a single moment of expression. Never set more than a few words. If you\'re tempted to use script for body text, choose an elegant italic serif instead.',
  },
]

const useCases = [
  {
    context: 'SaaS / Startup',
    icon: '⚡',
    heading: 'Inter 700 or DM Sans 700',
    body: 'Inter 400/500',
    pairingNote: 'Same font, different weights',
    accent: '#6366F1',
    rationale: 'Clarity over personality. Inter is already used by Figma, Vercel, Linear. Vary weight (400 body, 700 headings) rather than switching typefaces — it\'s simpler and just as effective.',
  },
  {
    context: 'Editorial / Blog',
    icon: '📰',
    heading: 'Playfair Display or Lora',
    body: 'Georgia or Merriweather',
    pairingNote: 'Serif + Serif',
    accent: '#F59E0B',
    rationale: 'Serif everywhere signals depth and credibility. Use generous line-height (1.8+) and limit line length to ~65 chars. Medium uses this pattern to great effect.',
  },
  {
    context: 'E-commerce',
    icon: '🛍',
    heading: 'Plus Jakarta Sans 700',
    body: 'Inter or Roboto 400',
    pairingNote: 'Sans + Sans',
    accent: '#22C55E',
    rationale: 'Product names and prices need to be scannable instantly. Avoid anything with strong personality — shoppers are focused on the product, not the typography.',
  },
  {
    context: 'Developer Tool',
    icon: '⌨️',
    heading: 'Inter 600',
    body: 'Inter 400 + JetBrains Mono for code',
    pairingNote: 'Sans + Monospace',
    accent: '#22C55E',
    rationale: 'Clean sans for all UI chrome, monospace only for actual code blocks. Never use serif in a dev tool — it signals the wrong era and aesthetic.',
  },
  {
    context: 'Luxury Brand',
    icon: '✦',
    heading: 'EB Garamond or Cormorant Garamond',
    body: 'DM Sans 300 (Light)',
    pairingNote: 'Serif + Light sans',
    accent: '#EC4899',
    rationale: 'Old-style serifs paired with extremely light sans body weight signals premium restraint. Genereous whitespace does as much work as the font choice. Never bold, never crowded.',
  },
  {
    context: 'Marketing / Landing',
    icon: '🎯',
    heading: 'Bebas Neue or Archivo Black',
    body: 'Inter or DM Sans',
    pairingNote: 'Display + Sans',
    accent: '#EF4444',
    rationale: 'Go bold and punchy for the hero headline — display fonts grab attention. Then switch immediately to a neutral, readable sans for all body copy. The contrast is the design.',
  },
]

const quickRules = [
  { rule: 'Limit yourself to 2 typefaces max per project', why: 'More than 2 creates visual noise without adding hierarchy — use weight, size, and style instead.' },
  { rule: 'Never set body text in a display font', why: 'Display fonts sacrifice readability for impact. Comfortable body reading needs consistent x-height and open letterforms.' },
  { rule: 'Match font personality to brand personality', why: 'A playful script on a law firm\'s site breaks trust. A bland system sans on a luxury brand feels cheap. The font is part of the message.' },
  { rule: 'Test at the actual size it will be rendered', why: 'Fonts behave differently at 12px vs 48px. Some faces that look elegant at display size become muddy or cramped at small sizes.' },
  { rule: 'Weight contrast beats font-family contrast', why: 'A heading in Inter 800 next to body in Inter 400 reads more clearly than two different typefaces at the same weight.' },
  { rule: 'Prefer variable fonts for performance', why: 'Variable fonts ship all weights and styles in one file. Inter, Roboto, and DM Sans all have variable font versions — use them.' },
]

// ─── FontCategoryCard ────────────────────────────────────────────────────────

function FontCategoryCard({ cat, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: active ? `rgba(${hexToRgb(cat.accent)}, 0.08)` : 'var(--bg-card)',
        border: `1px solid ${active ? cat.accent : 'var(--border)'}`,
        borderRadius: 'var(--radius-lg)',
        padding: '20px',
        cursor: 'pointer',
        textAlign: 'left',
        transition: 'all 0.2s ease',
        flex: '1 1 140px',
        minWidth: '130px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Big glyph background */}
      <div style={{
        position: 'absolute',
        bottom: '-8px',
        right: '8px',
        fontSize: '60px',
        fontWeight: '900',
        opacity: active ? 0.08 : 0.04,
        color: cat.accent,
        lineHeight: 1,
        pointerEvents: 'none',
        ...cat.style,
        transition: 'opacity 0.2s ease',
      }}>
        {cat.glyph}
      </div>
      <div style={{
        fontSize: '10px',
        fontWeight: '700',
        letterSpacing: '0.1em',
        color: cat.accent,
        textTransform: 'uppercase',
        marginBottom: '10px',
        opacity: 0.9,
      }}>
        {cat.name}
      </div>
      <div style={{
        ...cat.style,
        fontSize: '22px',
        fontWeight: '700',
        color: 'var(--text-primary)',
        lineHeight: 1.2,
        marginBottom: '8px',
      }}>
        The quick fox
      </div>
      <div style={{
        fontSize: '11px',
        color: 'var(--text-secondary)',
        lineHeight: 1.4,
      }}>
        {cat.personality}
      </div>
    </button>
  )
}

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `${r},${g},${b}`
}

function FontGuide() {
  const [activeCat, setActiveCat] = useState('sans')
  const cat = fontCategories.find(c => c.id === activeCat)

  return (
    <div>
      {/* Category cards */}
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '24px' }}>
        {fontCategories.map(c => (
          <FontCategoryCard
            key={c.id}
            cat={c}
            active={activeCat === c.id}
            onClick={() => setActiveCat(c.id)}
          />
        ))}
      </div>

      {/* Detail panel */}
      <motion.div
        key={activeCat}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        style={{
          background: 'var(--bg-card)',
          border: `1px solid ${cat.accent}40`,
          borderRadius: 'var(--radius-lg)',
          padding: '32px',
          marginBottom: '24px',
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
          {/* Left — examples + specimen */}
          <div>
            <p style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '0.1em', color: cat.accent, textTransform: 'uppercase', marginBottom: '16px' }}>
              Type Specimen
            </p>
            <div style={{
              background: 'rgba(0,0,0,0.2)',
              borderRadius: '12px',
              padding: '24px',
              marginBottom: '20px',
            }}>
              <div style={{ ...cat.style, fontSize: '36px', fontWeight: '700', color: 'var(--text-primary)', lineHeight: 1.1, marginBottom: '12px' }}>
                The quick brown fox
              </div>
              <div style={{ ...cat.style, fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />
                abcdefghijklmnopqrstuvwxyz<br />
                0123456789 !@#$%&
              </div>
            </div>
            <p style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '0.08em', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '10px' }}>
              Popular choices
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {cat.examples.map(name => (
                <span key={name} style={{
                  fontSize: '12px',
                  padding: '4px 10px',
                  borderRadius: '20px',
                  border: `1px solid ${cat.accent}50`,
                  color: cat.accent,
                  fontWeight: '500',
                }}>
                  {name}
                </span>
              ))}
            </div>
          </div>

          {/* Right — use / avoid + tip */}
          <div>
            <div style={{ marginBottom: '20px' }}>
              <p style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '0.08em', color: '#22C55E', textTransform: 'uppercase', marginBottom: '10px' }}>
                ✓ Use when
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {cat.use.map(u => (
                  <li key={u} style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '6px', paddingLeft: '16px', position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 0, color: '#22C55E', fontWeight: '700' }}>·</span>
                    {u}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <p style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '0.08em', color: '#EF4444', textTransform: 'uppercase', marginBottom: '10px' }}>
                ✗ Avoid when
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {cat.avoid.map(a => (
                  <li key={a} style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '6px', paddingLeft: '16px', position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 0, color: '#EF4444', fontWeight: '700' }}>·</span>
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{
              background: `rgba(${hexToRgb(cat.accent)}, 0.06)`,
              border: `1px solid ${cat.accent}30`,
              borderRadius: '10px',
              padding: '16px',
            }}>
              <p style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '0.08em', color: cat.accent, textTransform: 'uppercase', marginBottom: '8px' }}>
                Designer's note
              </p>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>
                {cat.tip}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Use case grid */}
      <div style={{ marginTop: '48px', marginBottom: '24px' }}>
        <p style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.12em', color: 'var(--accent-start)', textTransform: 'uppercase', marginBottom: '6px', opacity: 0.8 }}>
          Font by context
        </p>
        <h2 style={{ fontSize: '22px', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '8px', letterSpacing: '-0.02em' }}>
          What to use for your project
        </h2>
        <p style={{ fontSize: '15px', color: 'var(--text-secondary)', marginBottom: '24px', lineHeight: 1.6 }}>
          Font selection isn't just about aesthetics — it's about matching the emotional register of your product. Here's the right call for common design contexts.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
          {useCases.map(uc => (
            <div key={uc.context} style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-lg)',
              padding: '24px',
              transition: 'border-color 0.2s ease',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <span style={{ fontSize: '20px' }}>{uc.icon}</span>
                <div>
                  <p style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)', margin: 0 }}>{uc.context}</p>
                  <p style={{ fontSize: '11px', color: uc.accent, fontWeight: '600', margin: 0 }}>{uc.pairingNote}</p>
                </div>
              </div>
              <div style={{ marginBottom: '14px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '64px 1fr', gap: '6px 12px', alignItems: 'baseline' }}>
                  <span style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Heading</span>
                  <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)' }}>{uc.heading}</span>
                  <span style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Body</span>
                  <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{uc.body}</span>
                </div>
              </div>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0, borderTop: '1px solid var(--border)', paddingTop: '14px' }}>
                {uc.rationale}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick rules */}
      <div style={{ marginTop: '48px' }}>
        <p style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.12em', color: 'var(--accent-start)', textTransform: 'uppercase', marginBottom: '6px', opacity: 0.8 }}>
          Golden rules
        </p>
        <h2 style={{ fontSize: '22px', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '24px', letterSpacing: '-0.02em' }}>
          Font rules every designer should know
        </h2>
        <div style={{ display: 'grid', gap: '12px' }}>
          {quickRules.map((item, i) => (
            <div key={i} style={{
              display: 'grid',
              gridTemplateColumns: '32px 1fr',
              gap: '16px',
              alignItems: 'start',
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              padding: '20px',
            }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                background: 'rgba(99,102,241,0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '13px',
                fontWeight: '800',
                color: 'var(--accent-start)',
                flexShrink: 0,
              }}>
                {i + 1}
              </div>
              <div>
                <p style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '4px' }}>{item.rule}</p>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>{item.why}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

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
    <>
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
                <p style={{ fontFamily: 'Comic Sans MS, cursive', fontSize: '22px', color: 'rgba(255,255,255,0.9)', marginBottom: '8px' }}>THE BLOG POST TITLE!!!</p>
                <p style={{ fontFamily: 'Times New Roman, serif', fontSize: '11px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.2 }}>
                  Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
              </div>
            </div>
          }
          good={
            <div style={{ padding: '16px' }}>
              <div style={{ background: '#1a1030', borderRadius: '12px', padding: '32px', maxWidth: '480px', border: '1px solid rgba(124,58,237,0.3)' }}>
                <p style={{ fontFamily: 'Georgia, serif', fontSize: '26px', fontWeight: '700', color: '#F0F0F5', lineHeight: 1.2, marginBottom: '14px', letterSpacing: '-0.01em' }}>The Blog Post Title</p>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '16px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.75, maxWidth: '400px' }}>
                  Carefully chosen type at comfortable sizes, with generous line-height and an optimal paragraph width. The reader doesn't notice — they just enjoy the content.
                </p>
              </div>
            </div>
          }
          badLabel="Type Chaos"
          goodLabel="Typographic Harmony"
        />
      }
    />

    {/* Font Guide — detailed reference section below main chapter */}
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{
        maxWidth: 'var(--content-max)',
        margin: '0 auto',
        padding: '0 32px 80px',
      }}
    >
      <div style={{
        borderTop: '1px solid var(--border)',
        paddingTop: '64px',
        marginBottom: '40px',
      }}>
        <p style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.12em', color: 'var(--accent-start)', textTransform: 'uppercase', marginBottom: '6px', opacity: 0.8 }}>
          Font reference
        </p>
        <h2 style={{ fontSize: '28px', fontWeight: '900', color: 'var(--text-primary)', marginBottom: '10px', letterSpacing: '-0.02em' }}>
          Choosing the right font
        </h2>
        <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
          Every typeface carries a personality. Serif feels trusted. Sans-serif feels clean. Monospace feels precise. Picking the wrong one is like wearing a suit to the beach — technically clothing, but completely wrong for the context.
        </p>
      </div>
      <FontGuide />
    </motion.div>
    </>
  )
}
