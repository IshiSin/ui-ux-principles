import { useState } from 'react'
import ChapterLayout from '../shared/ChapterLayout'

// ── 1. Top-level: Color chaos vs. 60-30-10 system ────────────────────────

function DashboardCard({ mode }) {
  const isChaos = mode === 'chaos'

  if (isChaos) {
    return (
      <div style={{
        background: '#0d7377',
        border: '3px dashed #f5a623',
        borderRadius: '14px',
        padding: '24px',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <p style={{ fontSize: '12px', fontWeight: '700', color: '#ffe66d', textTransform: 'uppercase' }}>Revenue</p>
          <span style={{ background: '#9b59b6', color: '#2ecc71', fontSize: '10px', fontWeight: '700', padding: '2px 8px', borderRadius: '4px' }}>LIVE</span>
        </div>
        <p style={{ fontSize: '36px', fontWeight: '900', color: '#ff6b6b', marginBottom: '4px', letterSpacing: '-0.03em' }}>$24,500</p>
        <p style={{ fontSize: '12px', color: '#e74c3c', marginBottom: '16px' }}>↑ 12% from last month</p>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          <div style={{ background: '#27ae60', borderRadius: '8px', padding: '10px', flex: 1 }}>
            <p style={{ fontSize: '9px', color: '#f5a623', marginBottom: '2px', fontWeight: '700' }}>SESSIONS</p>
            <p style={{ fontSize: '17px', fontWeight: '800', color: '#9b59b6' }}>1,847</p>
          </div>
          <div style={{ background: '#e74c3c', borderRadius: '8px', padding: '10px', flex: 1 }}>
            <p style={{ fontSize: '9px', color: '#0d7377', marginBottom: '2px', fontWeight: '700' }}>USERS</p>
            <p style={{ fontSize: '17px', fontWeight: '800', color: '#ffe66d' }}>492</p>
          </div>
        </div>
        <button style={{
          width: '100%', padding: '9px',
          background: '#f5a623', border: 'none', borderRadius: '8px',
          color: '#9b59b6', fontSize: '13px', fontWeight: '700', cursor: 'pointer',
        }}>
          View Full Report
        </button>
      </div>
    )
  }

  return (
    <div style={{
      background: '#0A0A0F',
      border: '1px solid rgba(99,102,241,0.2)',
      borderRadius: '14px',
      padding: '24px',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <p style={{ fontSize: '12px', fontWeight: '600', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Revenue</p>
        <span style={{ background: 'rgba(34,197,94,0.12)', color: '#22C55E', fontSize: '10px', fontWeight: '700', padding: '2px 8px', borderRadius: '4px' }}>LIVE</span>
      </div>
      <p style={{ fontSize: '36px', fontWeight: '900', color: '#F0F0F5', marginBottom: '4px', letterSpacing: '-0.03em' }}>$24,500</p>
      <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)', marginBottom: '16px' }}>
        <span style={{ color: '#22C55E' }}>↑ 12%</span> from last month
      </p>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <div style={{ background: '#14141B', borderRadius: '8px', padding: '10px', flex: 1 }}>
          <p style={{ fontSize: '9px', color: 'rgba(255,255,255,0.28)', marginBottom: '2px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Sessions</p>
          <p style={{ fontSize: '17px', fontWeight: '800', color: '#F0F0F5' }}>1,847</p>
        </div>
        <div style={{ background: '#14141B', borderRadius: '8px', padding: '10px', flex: 1 }}>
          <p style={{ fontSize: '9px', color: 'rgba(255,255,255,0.28)', marginBottom: '2px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Users</p>
          <p style={{ fontSize: '17px', fontWeight: '800', color: '#F0F0F5' }}>492</p>
        </div>
      </div>
      <button style={{
        width: '100%', padding: '9px',
        background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
        border: 'none', borderRadius: '8px',
        color: 'white', fontSize: '13px', fontWeight: '700', cursor: 'pointer',
      }}>
        View Full Report →
      </button>
    </div>
  )
}

function ColorSystemComparison() {
  const panels = [
    {
      mode: 'chaos',
      badge: 'No Color System',
      badgeColor: '#EF4444',
      notes: [
        { label: 'Background', text: 'Arbitrary teal — no connection to brand or surface hierarchy' },
        { label: 'Metric', text: 'Red number looks like a loss, not a revenue figure' },
        { label: 'Sub-stats', text: 'Green and red backgrounds carry semantic meaning — wrong here' },
        { label: 'CTA', text: 'Yellow on teal — nothing earns prominence, everything screams' },
      ],
      desc: 'Every element picks its own color. Nothing recedes, nothing leads. The eye spins and exits.',
    },
    {
      mode: 'system',
      badge: '60-30-10 Rule',
      badgeColor: '#22C55E',
      notes: [
        { label: '60% — Background', text: 'Near-black is the dominant surface. Everything sits on it.' },
        { label: '30% — Surfaces', text: 'Slightly lighter cards visually separate groups without adding color noise.' },
        { label: 'Semantic green', text: 'Green only for the positive delta — reserved, purposeful.' },
        { label: '10% — Accent', text: 'Gradient appears once on the CTA. That singularity makes it unmissable.' },
      ],
      desc: 'Background takes 60%, surfaces 30%, accent 10%. Rarity is what makes the button irresistible.',
    },
  ]

  const [hovered, setHovered] = useState(null)

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
      {panels.map(({ mode, badge, badgeColor, notes, desc }) => (
        <div key={mode} style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <span style={{
              fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em',
              textTransform: 'uppercase', padding: '3px 8px', borderRadius: '4px',
              background: `${badgeColor}18`, color: badgeColor,
            }}>{badge}</span>
          </div>

          <div
            style={{ position: 'relative', display: 'inline-block' }}
            onMouseEnter={() => setHovered(mode)}
            onMouseLeave={() => setHovered(null)}
          >
            <DashboardCard mode={mode} />

            {hovered === mode && (
              <div style={{
                position: 'absolute',
                top: 0,
                left: mode === 'chaos' ? 'calc(100% + 12px)' : 'auto',
                right: mode === 'system' ? 'calc(100% + 12px)' : 'auto',
                width: '190px',
                display: 'flex',
                flexDirection: 'column',
                gap: '7px',
                pointerEvents: 'none',
                zIndex: 10,
              }}>
                {notes.map((note, i) => (
                  <div key={i} style={{
                    background: '#0A0A0F',
                    border: `1px solid ${badgeColor}44`,
                    borderRadius: '8px',
                    padding: '8px 10px',
                    fontSize: '11px',
                    color: 'rgba(255,255,255,0.6)',
                    lineHeight: 1.5,
                    boxShadow: '0 4px 16px rgba(0,0,0,0.5)',
                  }}>
                    <span style={{ color: badgeColor, fontWeight: '700', display: 'block', marginBottom: '2px' }}>{note.label}</span>
                    {note.text}
                  </div>
                ))}
              </div>
            )}
          </div>

          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '12px', lineHeight: 1.6, textAlign: 'center' }}>
            {desc}
          </p>
        </div>
      ))}
    </div>
  )
}

// ── 2. Semantic Color Insight ─────────────────────────────────────────────

function AlertRow({ icon, label, message, labelColor, bg, border }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'flex-start', gap: '10px',
      padding: '10px 14px',
      background: bg,
      border: `1px solid ${border}`,
      borderRadius: '8px',
    }}>
      <span style={{ fontSize: '13px', flexShrink: 0, marginTop: '1px', fontWeight: '700', color: labelColor }}>{icon}</span>
      <div>
        <p style={{ fontSize: '12px', fontWeight: '700', color: labelColor, marginBottom: '2px' }}>{label}</p>
        <p style={{ fontSize: '11px', color: 'rgba(240,240,245,0.55)', lineHeight: 1.5 }}>{message}</p>
      </div>
    </div>
  )
}

function SemanticColorInsight() {
  const alerts = [
    { label: 'Success', message: 'Your changes have been saved.' },
    { label: 'Error', message: 'Payment failed — check your card details.' },
    { label: 'Warning', message: 'Your storage is 87% full.' },
    { label: 'Info', message: 'A new version is available.' },
  ]

  const chaosConfigs = [
    { icon: '●', labelColor: '#9b59b6', bg: 'rgba(155,89,182,0.08)', border: 'rgba(155,89,182,0.25)' },
    { icon: '●', labelColor: '#27ae60', bg: 'rgba(39,174,96,0.08)', border: 'rgba(39,174,96,0.25)' },
    { icon: '●', labelColor: '#3498db', bg: 'rgba(52,152,219,0.08)', border: 'rgba(52,152,219,0.25)' },
    { icon: '●', labelColor: '#e74c3c', bg: 'rgba(231,76,60,0.08)', border: 'rgba(231,76,60,0.25)' },
  ]

  const semanticConfigs = [
    { icon: '✓', labelColor: '#22C55E', bg: 'rgba(34,197,94,0.07)', border: 'rgba(34,197,94,0.22)' },
    { icon: '✕', labelColor: '#EF4444', bg: 'rgba(239,68,68,0.07)', border: 'rgba(239,68,68,0.22)' },
    { icon: '⚠', labelColor: '#F59E0B', bg: 'rgba(245,158,11,0.07)', border: 'rgba(245,158,11,0.22)' },
    { icon: 'i', labelColor: '#6366F1', bg: 'rgba(99,102,241,0.07)', border: 'rgba(99,102,241,0.22)' },
  ]

  const chaosFaults = [
    'Purple for success — nothing fires "done"',
    'Green for error — calm response to a critical failure',
    'Blue for warning — reads as neutral info, no urgency',
    'Red for info — triggers false alarm',
  ]

  const semanticCorrect = [
    'Green = complete, approved, positive — universal',
    'Red = stop, danger, broken — universal',
    'Amber = caution, check this, approaching limit',
    'Blue/accent = neutral notification, no alarm',
  ]

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '32px',
      marginTop: '64px',
    }}>
      <div style={{ marginBottom: '28px' }}>
        <p style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px' }}>
          Colors carry preloaded meaning — respect it
        </p>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          Decades of software have trained users to read color as signal:{' '}
          <strong style={{ color: '#22C55E' }}>green</strong> means go,{' '}
          <strong style={{ color: '#EF4444' }}>red</strong> means danger,{' '}
          <strong style={{ color: '#F59E0B' }}>amber</strong> means caution.
          Using arbitrary colors for these states forces users to relearn your system from scratch — and breaks instinctive reactions.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
        {[
          { id: 'chaos', badge: 'Arbitrary', badgeColor: '#EF4444', label: 'Colors assigned randomly', configs: chaosConfigs, notes: chaosFaults },
          { id: 'semantic', badge: 'Semantic', badgeColor: '#22C55E', label: 'Colors that match expectation', configs: semanticConfigs, notes: semanticCorrect },
        ].map(({ id, badge, badgeColor, label, configs, notes }) => (
          <div key={id}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <span style={{
                fontSize: '11px', fontWeight: '700', letterSpacing: '0.08em',
                padding: '3px 8px', borderRadius: '4px',
                background: `${badgeColor}20`, color: badgeColor,
                textTransform: 'uppercase',
              }}>{badge}</span>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{label}</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '14px' }}>
              {alerts.map((alert, i) => (
                <AlertRow key={alert.label} {...alert} {...configs[i]} />
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              {notes.map((note, i) => (
                <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                  <span style={{ color: badgeColor, fontSize: '11px', flexShrink: 0, marginTop: '1px', fontWeight: '700' }}>
                    {id === 'chaos' ? '✗' : '✓'}
                  </span>
                  <p style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{note}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: '28px', padding: '16px 20px',
        background: 'rgba(99,102,241,0.06)',
        border: '1px solid rgba(99,102,241,0.18)',
        borderRadius: '10px',
        display: 'flex', gap: '20px', flexWrap: 'wrap',
      }}>
        {[
          { color: '#22C55E', label: 'Green', role: 'Success · saved · approved · positive delta' },
          { color: '#EF4444', label: 'Red', role: 'Error · danger · destructive · critical' },
          { color: '#F59E0B', label: 'Amber', role: 'Warning · caution · expiring · approaching limit' },
          { color: '#6366F1', label: 'Blue / Accent', role: 'Info · primary action · neutral notification' },
        ].map(row => (
          <div key={row.label} style={{ flex: '1', minWidth: '140px', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: row.color, flexShrink: 0, marginTop: '4px' }} />
            <div>
              <p style={{ fontSize: '11px', fontWeight: '700', color: row.color, marginBottom: '2px' }}>{row.label}</p>
              <p style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{row.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── 3. Color Temperature Insight ─────────────────────────────────────────

function ProductCard({ scheme }) {
  const configs = {
    warm: {
      bg: '#180D04', surface: '#261508',
      border: 'rgba(245,124,0,0.2)',
      accentGrad: 'linear-gradient(135deg, #E65100, #F57C00)',
      accent: '#F59E0B', text: '#FFF4E6',
      sub: 'rgba(255,235,200,0.45)',
      tagBg: 'rgba(245,124,0,0.12)', tagColor: '#F57C00', tagText: 'Trending',
      btnColor: '#fff',
    },
    cool: {
      bg: '#04080F', surface: '#0A1020',
      border: 'rgba(56,189,248,0.18)',
      accentGrad: 'linear-gradient(135deg, #0369A1, #6366F1)',
      accent: '#38BDF8', text: '#EEF6FF',
      sub: 'rgba(200,230,255,0.42)',
      tagBg: 'rgba(14,165,233,0.1)', tagColor: '#38BDF8', tagText: 'Featured',
      btnColor: '#fff',
    },
    neutral: {
      bg: '#F9FAFB', surface: '#FFFFFF',
      border: '#E5E7EB',
      accentGrad: 'linear-gradient(135deg, #1F2937, #374151)',
      accent: '#374151', text: '#111827',
      sub: '#9CA3AF',
      tagBg: '#F3F4F6', tagColor: '#6B7280', tagText: 'New',
      btnColor: '#fff',
    },
  }

  const c = configs[scheme]
  const emojis = { warm: '🕯️', cool: '💎', neutral: '◻' }

  return (
    <div style={{
      background: c.bg,
      border: `1px solid ${c.border}`,
      borderRadius: '14px',
      overflow: 'hidden',
    }}>
      <div style={{
        height: '90px', background: c.accentGrad,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative',
      }}>
        <span style={{ fontSize: '26px' }}>{emojis[scheme]}</span>
        <span style={{
          position: 'absolute', top: '8px', right: '8px',
          fontSize: '10px', fontWeight: '700', padding: '2px 7px', borderRadius: '4px',
          background: c.tagBg, color: c.tagColor,
        }}>{c.tagText}</span>
      </div>
      <div style={{ background: c.surface, padding: '14px' }}>
        <p style={{ fontSize: '13px', fontWeight: '700', color: c.text, marginBottom: '3px' }}>Artisan Collection</p>
        <p style={{ fontSize: '11px', color: c.sub, marginBottom: '12px', lineHeight: 1.5 }}>
          Handcrafted with premium materials
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '20px', fontWeight: '900', color: c.accent, letterSpacing: '-0.02em' }}>$129</span>
          <button style={{
            padding: '6px 12px', background: c.accentGrad,
            border: 'none', borderRadius: '6px',
            color: c.btnColor, fontSize: '11px', fontWeight: '700', cursor: 'pointer',
          }}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

function ColorTemperatureInsight() {
  const cols = [
    {
      scheme: 'warm',
      badge: 'Warm palette',
      badgeColor: '#F57C00',
      hues: 'Orange · Amber · Red-brown',
      emotion: 'Energy, appetite, impulse, urgency',
      brands: 'Food & beverage, lifestyle, sale, entertainment',
    },
    {
      scheme: 'cool',
      badge: 'Cool palette',
      badgeColor: '#38BDF8',
      hues: 'Blue · Cyan · Indigo',
      emotion: 'Trust, calm, precision, reliability',
      brands: 'Finance, health, SaaS, tech, medical',
    },
    {
      scheme: 'neutral',
      badge: 'Neutral palette',
      badgeColor: '#9CA3AF',
      hues: 'Black · White · Grey',
      emotion: 'Premium, minimal, timeless, serious',
      brands: 'Luxury fashion, editorial, architecture',
    },
  ]

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '32px',
      marginTop: '64px',
    }}>
      <div style={{ marginBottom: '28px' }}>
        <p style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px' }}>
          Color temperature sets emotional tone before content does
        </p>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          The same product card in a warm, cool, or neutral palette communicates a completely different brand personality.
          The information is identical — the color does all the emotional work.
          Pick the temperature that matches your brand's intent, not just your aesthetic preference.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px' }}>
        {cols.map(col => (
          <span key={`b-${col.scheme}`} style={{
            display: 'inline-block', marginBottom: '10px',
            fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em',
            padding: '3px 8px', borderRadius: '4px',
            background: `${col.badgeColor}20`, color: col.badgeColor,
            textTransform: 'uppercase',
          }}>{col.badge}</span>
        ))}

        {cols.map(col => (
          <ProductCard key={`c-${col.scheme}`} scheme={col.scheme} />
        ))}

        {cols.map(col => (
          <div key={`d-${col.scheme}`} style={{ marginTop: '10px' }}>
            <p style={{ fontSize: '11px', fontWeight: '700', color: col.badgeColor, marginBottom: '4px' }}>{col.hues}</p>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '4px' }}>{col.emotion}</p>
            <p style={{ fontSize: '11px', color: 'var(--text-secondary)', opacity: 0.55, fontStyle: 'italic' }}>{col.brands}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── 4. Accent Scarcity Insight ────────────────────────────────────────────

function AccentInterface({ mode }) {
  const everywhere = mode === 'everywhere'

  const navLinkColor = everywhere ? '#6366F1' : 'rgba(255,255,255,0.4)'
  const titleColor = everywhere ? '#6366F1' : '#F0F0F5'
  const tagColor = everywhere ? '#6366F1' : 'rgba(255,255,255,0.28)'
  const tagBorder = everywhere ? 'rgba(99,102,241,0.6)' : '#2A2A35'
  const tagBg = everywhere ? 'rgba(99,102,241,0.1)' : 'transparent'
  const iconColor = everywhere ? '#6366F1' : '#8888A0'
  const metricColor = everywhere ? '#6366F1' : '#F0F0F5'
  const outerBorder = everywhere ? 'rgba(99,102,241,0.35)' : '#2A2A35'
  const cardBorder = everywhere ? 'rgba(99,102,241,0.35)' : '#2A2A35'
  const logoColor = everywhere ? '#6366F1' : '#F0F0F5'

  return (
    <div style={{
      background: '#0A0A0F',
      border: `1px solid ${outerBorder}`,
      borderRadius: '12px',
      overflow: 'hidden',
    }}>
      {/* Nav */}
      <div style={{
        padding: '10px 16px',
        background: '#14141B',
        borderBottom: `1px solid ${cardBorder}`,
        display: 'flex', gap: '14px', alignItems: 'center',
      }}>
        <span style={{ fontSize: '13px', fontWeight: '700', color: logoColor }}>
          UX<span style={{ color: everywhere ? '#6366F1' : '#6366F1' }}>.</span>
        </span>
        <div style={{ flex: 1, display: 'flex', gap: '14px' }}>
          {['Dashboard', 'Reports', 'Settings'].map(l => (
            <span key={l} style={{ fontSize: '11px', color: navLinkColor, cursor: 'pointer' }}>{l}</span>
          ))}
        </div>
        <div style={{
          width: '26px', height: '26px', borderRadius: '50%',
          background: everywhere ? 'rgba(99,102,241,0.2)' : '#1A1A24',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          border: `1px solid ${everywhere ? '#6366F1' : '#2A2A35'}`,
        }}>
          <span style={{ fontSize: '10px', fontWeight: '700', color: everywhere ? '#6366F1' : '#8888A0' }}>A</span>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
          <div>
            <p style={{ fontSize: '13px', fontWeight: '700', color: titleColor, marginBottom: '6px' }}>
              Analytics Overview
            </p>
            <div style={{ display: 'flex', gap: '6px' }}>
              {['Dashboard', 'Q1 2026'].map(t => (
                <span key={t} style={{
                  fontSize: '10px', fontWeight: '600',
                  padding: '2px 7px', borderRadius: '4px',
                  color: tagColor, border: `1px solid ${tagBorder}`,
                  background: tagBg,
                }}>{t}</span>
              ))}
            </div>
          </div>
          <span style={{ color: iconColor, fontSize: '16px', cursor: 'pointer' }}>⚙</span>
        </div>

        <div style={{
          background: '#14141B', borderRadius: '8px', padding: '12px', marginBottom: '12px',
          border: `1px solid ${cardBorder}`,
        }}>
          <p style={{ fontSize: '9px', color: 'rgba(255,255,255,0.28)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Total Revenue</p>
          <p style={{ fontSize: '24px', fontWeight: '900', color: metricColor, letterSpacing: '-0.02em' }}>$24,500</p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '12px' }}>
            {['View all', 'Export', 'Share'].map(l => (
              <span key={l} style={{ fontSize: '11px', color: navLinkColor, cursor: 'pointer' }}>{l}</span>
            ))}
          </div>
          <button style={{
            padding: '6px 13px',
            background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
            border: 'none', borderRadius: '6px',
            color: 'white', fontSize: '11px', fontWeight: '700', cursor: 'pointer',
          }}>
            Upgrade →
          </button>
        </div>
      </div>
    </div>
  )
}

function AccentScarcityInsight() {
  const panels = [
    {
      mode: 'everywhere',
      badge: 'Accent everywhere',
      badgeColor: '#EF4444',
      verdictBg: 'rgba(239,68,68,0.1)',
      verdictBorder: 'rgba(239,68,68,0.3)',
      verdictColor: '#EF4444',
      verdictLabel: '✗ Nothing stands out',
      notes: [
        'Logo, nav links, title, tags, metric, icon, card border, footer links — 10+ elements in accent',
        'When everything is indigo, nothing is indigo — the eye stops differentiating',
        'The CTA button is invisible — same hue as everything around it',
      ],
    },
    {
      mode: 'sparingly',
      badge: 'Accent once',
      badgeColor: '#22C55E',
      verdictBg: 'rgba(34,197,94,0.1)',
      verdictBorder: 'rgba(34,197,94,0.3)',
      verdictColor: '#22C55E',
      verdictLabel: '✓ Eye goes straight to the CTA',
      notes: [
        'Everything is neutral grey or white — no competition for the accent',
        'Scarcity creates magnetism: one indigo element pulls every sightline toward it',
        'Less color, more impact — the Upgrade button is unmissable',
      ],
    },
  ]

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '32px',
      marginTop: '64px',
    }}>
      <div style={{ marginBottom: '28px' }}>
        <p style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px' }}>
          Accent color loses power the more you use it
        </p>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          Accent is a <strong style={{ color: 'var(--text-primary)' }}>scarcity tool</strong> — it works because it's rare.
          Every additional use of the accent color dilutes the next one.
          Reserve it for the <strong style={{ color: 'var(--text-primary)' }}>one action that matters most</strong> on the screen,
          and let everything else recede neutrally.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px' }}>
        {panels.map(({ mode, badge, badgeColor, verdictBg, verdictBorder, verdictColor, verdictLabel, notes }) => (
          <div key={mode}>
            <span style={{
              display: 'inline-block', marginBottom: '10px',
              fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em',
              padding: '3px 8px', borderRadius: '4px',
              background: `${badgeColor}18`, color: badgeColor, textTransform: 'uppercase',
            }}>{badge}</span>

            <AccentInterface mode={mode} />

            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '5px',
              marginTop: '10px', padding: '4px 10px', borderRadius: '20px',
              background: verdictBg, border: `1px solid ${verdictBorder}`,
            }}>
              <span style={{ fontSize: '11px', color: verdictColor, fontWeight: '600' }}>{verdictLabel}</span>
            </div>

            <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {notes.map((note, i) => (
                <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                  <span style={{ color: badgeColor, fontSize: '11px', flexShrink: 0, marginTop: '1px', fontWeight: '700' }}>
                    {mode === 'everywhere' ? '✗' : '✓'}
                  </span>
                  <p style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{note}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: '28px', padding: '16px 20px',
        background: 'rgba(99,102,241,0.06)',
        border: '1px solid rgba(99,102,241,0.18)',
        borderRadius: '10px',
        display: 'flex', gap: '24px', flexWrap: 'wrap', alignItems: 'center',
      }}>
        <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-primary)' }}>Accent belongs on:</span>
        {[
          { text: 'Primary CTA button', ok: true },
          { text: 'Active nav item', ok: true },
          { text: 'Selected state', ok: true },
          { text: 'All nav links', ok: false },
          { text: 'Section headings', ok: false },
          { text: 'Default icons', ok: false },
          { text: 'Card borders', ok: false },
          { text: 'All body links', ok: false },
        ].map(r => (
          <span key={r.text} style={{ fontSize: '11px', color: r.ok ? '#22C55E' : '#EF4444', fontWeight: '500' }}>
            {r.ok ? '✓' : '✗'} {r.text}
          </span>
        ))}
      </div>
    </div>
  )
}

// ── 5. Contrast & Readability Insight ────────────────────────────────────

function ContrastSwatch({ bg, textColor, label, ratio, passes, note, isLight }) {
  return (
    <div style={{
      background: bg,
      border: isLight ? '1px solid #E5E7EB' : '1px solid rgba(255,255,255,0.06)',
      borderRadius: '10px',
      padding: '16px',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <span style={{ fontSize: '10px', fontWeight: '700', color: textColor, opacity: 0.45, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Caption text
        </span>
        <span style={{
          fontSize: '10px', fontWeight: '700', padding: '2px 6px', borderRadius: '4px',
          background: passes ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)',
          color: passes ? '#22C55E' : '#EF4444',
        }}>
          {passes ? 'AA PASS' : 'AA FAIL'}
        </span>
      </div>

      <p style={{ fontSize: '14px', fontWeight: '600', color: textColor, lineHeight: 1.4, marginBottom: '10px' }}>
        Body text: is this readable enough?
      </p>

      <div style={{
        borderTop: `1px solid ${isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.06)'}`,
        paddingTop: '10px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <span style={{ fontSize: '10px', color: textColor, opacity: 0.35 }}>{label}</span>
        <span style={{ fontSize: '12px', fontWeight: '800', color: passes ? '#22C55E' : '#EF4444' }}>{ratio}</span>
      </div>

      {note && (
        <p style={{
          fontSize: '10px', color: isLight ? '#6B7280' : 'rgba(255,255,255,0.32)',
          lineHeight: 1.4, marginTop: '8px', fontStyle: 'italic',
        }}>
          {note}
        </p>
      )}
    </div>
  )
}

function ContrastInsight() {
  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '32px',
      marginTop: '64px',
    }}>
      <div style={{ marginBottom: '28px' }}>
        <p style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px' }}>
          Contrast ratio determines whether users can actually read you
        </p>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          WCAG AA requires at least{' '}
          <strong style={{ color: 'var(--text-primary)' }}>4.5:1</strong> for normal text and{' '}
          <strong style={{ color: 'var(--text-primary)' }}>3:1</strong> for large or bold text (18px+ regular, or 14px+ bold).
          Low contrast strains readers in bright light, on phone screens outdoors, and for users with visual impairments.
          Decorative elements and disabled states are exempt — everything else must pass.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' }}>
        <ContrastSwatch
          bg="#6366F1"
          textColor="rgba(255,255,255,0.28)"
          label="White 28% on Indigo"
          ratio="1.6:1"
          passes={false}
          note="Classic mistake: muting CTA text with opacity on a colored button"
        />
        <ContrastSwatch
          bg="#6366F1"
          textColor="rgba(255,255,255,0.7)"
          label="White 70% on Indigo"
          ratio="3.1:1"
          passes={false}
          note="Passes large text only — still unsafe for body copy on colored bg"
        />
        <ContrastSwatch
          bg="#6366F1"
          textColor="#ffffff"
          label="Pure white on Indigo"
          ratio="4.7:1"
          passes={true}
          note="Full white on indigo — clean, accessible, and visually strong"
        />
        <ContrastSwatch
          bg="#F9FAFB"
          textColor="#AAAABC"
          label="Muted grey on near-white"
          ratio="2.6:1"
          passes={false}
          isLight
          note="Light grey feels soft but fails on light backgrounds — a very common error"
        />
        <ContrastSwatch
          bg="#F9FAFB"
          textColor="#6B7280"
          label="Mid grey on near-white"
          ratio="4.8:1"
          passes={true}
          isLight
          note="Step darker and you get accessibility with the same visual softness"
        />
        <ContrastSwatch
          bg="#0A0A0F"
          textColor="#F0F0F5"
          label="Near-white on near-black"
          ratio="17.4:1"
          passes={true}
          note="Maximum contrast — best for primary text on dark backgrounds"
        />
      </div>

      <div style={{
        marginTop: '24px', padding: '14px 20px',
        background: 'rgba(99,102,241,0.06)',
        border: '1px solid rgba(99,102,241,0.18)',
        borderRadius: '8px',
        display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'center',
      }}>
        <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-primary)' }}>Rules:</span>
        {[
          { text: 'Body text → 4.5:1 minimum', ok: true },
          { text: 'Large / bold text → 3:1 minimum', ok: true },
          { text: 'Never use opacity to mute text on a colored background', ok: false },
          { text: 'Use a darker tint of the bg hue for secondary text instead', ok: true },
        ].map((r, i) => (
          <span key={i} style={{ fontSize: '11px', color: r.ok ? '#22C55E' : '#EF4444' }}>
            {r.ok ? '✓' : '✗'} {r.text}
          </span>
        ))}
      </div>
    </div>
  )
}

// ── Export ────────────────────────────────────────────────────────────────

export default function ColorTheory() {
  return (
    <ChapterLayout
      hero={
        <div style={{ textAlign: 'center', padding: '24px 0' }}>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(36px, 5.5vw, 64px)',
            fontWeight: '700',
            fontStyle: 'italic',
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            marginBottom: '20px',
            color: 'var(--text-primary)',
          }}>
            <span className="gradient-text">Color</span> communicates<br />
            before users read a word.
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto' }}>
            Every color choice signals meaning, sets emotion, and guides attention — often before the user consciously notices.
          </p>
        </div>
      }
      insight={
        <>
          <ColorSystemComparison />
          <SemanticColorInsight />
          <ColorTemperatureInsight />
          <AccentScarcityInsight />
          <ContrastInsight />
        </>
      }
    />
  )
}
