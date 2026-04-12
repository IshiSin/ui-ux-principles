import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ChapterLayout from '../shared/ChapterLayout'
import GoodBadToggle from '../shared/GoodBadToggle'

// ── Playground: consistent vs ad-hoc component system ───────────────────────

const cards = [
  {
    tag: 'Article',
    tagColor: '#6366F1',
    title: 'Design systems at scale',
    body: 'How Figma, Linear, and Vercel keep their UI feeling like one product.',
    meta: '8 min · Anna Kim',
  },
  {
    tag: 'Tutorial',
    tagColor: '#22C55E',
    title: 'Tokens, not values',
    body: 'Stop hardcoding colors and radii. Here\'s how to build a token layer from scratch.',
    meta: '5 min · Dev Patel',
  },
  {
    tag: 'Opinion',
    tagColor: '#F59E0B',
    title: 'Consistency is a UX feature',
    body: 'Every time a user has to re-learn how your UI works, you\'ve failed them.',
    meta: '4 min · Sara Chen',
  },
]

// Ad-hoc overrides per card — each styled as if a different designer touched it
const adHocStyles = [
  {
    cardRadius: '4px',
    cardPad: '14px',
    tagRadius: '3px',
    tagSize: '9px',
    titleSize: '13px',
    titleWeight: '600',
    bodySize: '12px',
    btnStyle: { background: 'transparent', border: '1px solid #6366F1', color: '#6366F1', borderRadius: '6px', padding: '7px 14px', fontSize: '12px', fontWeight: '500' },
    btnLabel: 'Read more',
    metaPos: 'bottom',
  },
  {
    cardRadius: '20px',
    cardPad: '24px',
    tagRadius: '20px',
    tagSize: '11px',
    titleSize: '16px',
    titleWeight: '800',
    bodySize: '13px',
    btnStyle: { background: '#22C55E', border: 'none', color: '#fff', borderRadius: '20px', padding: '9px 20px', fontSize: '13px', fontWeight: '700' },
    btnLabel: 'Open →',
    metaPos: 'top',
  },
  {
    cardRadius: '12px',
    cardPad: '20px',
    tagRadius: '6px',
    tagSize: '10px',
    titleSize: '14px',
    titleWeight: '700',
    bodySize: '11px',
    btnStyle: { background: 'none', border: 'none', color: '#F59E0B', borderRadius: '0', padding: '4px 0', fontSize: '12px', fontWeight: '600', textDecoration: 'underline' },
    btnLabel: 'Continue reading',
    metaPos: 'bottom',
  },
]

const systemStyle = {
  cardRadius: '10px',
  cardPad: '20px',
  tagRadius: '4px',
  tagSize: '10px',
  titleSize: '14px',
  titleWeight: '700',
  bodySize: '13px',
  btnStyle: { background: 'linear-gradient(135deg, #6366F1, #8B5CF6)', border: 'none', color: '#fff', borderRadius: '6px', padding: '8px 16px', fontSize: '13px', fontWeight: '600' },
  btnLabel: 'Read article',
  metaPos: 'bottom',
}

function ContentCard({ card, style, consistent }) {
  const s = consistent ? systemStyle : style
  return (
    <div style={{
      background: '#ffffff',
      border: '1px solid #e5e7eb',
      borderRadius: s.cardRadius,
      padding: s.cardPad,
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      transition: 'all 0.4s ease',
    }}>
      {s.metaPos === 'top' && (
        <p style={{ fontSize: '11px', color: '#9ca3af', margin: 0 }}>{card.meta}</p>
      )}
      <span style={{
        display: 'inline-block',
        fontSize: s.tagSize,
        fontWeight: '700',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: card.tagColor,
        background: `${card.tagColor}15`,
        padding: '2px 7px',
        borderRadius: s.tagRadius,
        alignSelf: 'flex-start',
        transition: 'all 0.4s ease',
      }}>
        {card.tag}
      </span>
      <p style={{ fontSize: s.titleSize, fontWeight: s.titleWeight, color: '#111827', lineHeight: 1.3, margin: 0, transition: 'all 0.4s ease' }}>
        {card.title}
      </p>
      <p style={{ fontSize: s.bodySize, color: '#6b7280', lineHeight: 1.6, margin: 0, transition: 'all 0.4s ease' }}>
        {card.body}
      </p>
      {s.metaPos === 'bottom' && (
        <p style={{ fontSize: '11px', color: '#9ca3af', margin: 0 }}>{card.meta}</p>
      )}
      <button style={{ ...s.btnStyle, cursor: 'pointer', alignSelf: 'flex-start', transition: 'all 0.4s ease' }}>
        {s.btnLabel}
      </button>
    </div>
  )
}

function RepetitionPlayground() {
  const [consistent, setConsistent] = useState(false)

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
    }}>
      <div style={{
        padding: '18px 28px',
        borderBottom: '1px solid var(--border)',
        display: 'flex', gap: '10px', alignItems: 'center',
      }}>
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => setConsistent(!consistent)}
          style={{
            padding: '8px 16px',
            background: consistent ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.1)',
            border: `1px solid ${consistent ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.25)'}`,
            borderRadius: '6px',
            color: consistent ? '#22C55E' : '#EF4444',
            fontSize: '13px', fontWeight: '600', cursor: 'pointer',
          }}
        >
          {consistent ? '← Break the system' : 'Apply design system →'}
        </motion.button>
        <span style={{ marginLeft: 'auto', fontSize: '12px', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
          {consistent ? 'One system. Every component a sibling.' : 'Three cards styled independently — three different products.'}
        </span>
      </div>

      <div style={{ padding: '28px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
        {cards.map((card, i) => (
          <ContentCard key={card.title} card={card} style={adHocStyles[i]} consistent={consistent} />
        ))}
      </div>
    </div>
  )
}

// ── Good / Bad: settings navigation ─────────────────────────────────────────

const navItems = ['Overview', 'Members', 'Billing', 'Integrations', 'Security']

function BadNav() {
  const [active, setActive] = useState('Members')

  const activeStyles = {
    Overview: { background: '#f3f4f6', color: '#111827', fontWeight: '600', borderBottom: '2px solid #6366F1', borderRadius: '0' },
    Members: { background: 'rgba(99,102,241,0.1)', color: '#6366F1', fontWeight: '700', borderLeft: '3px solid #6366F1', borderRadius: '0 8px 8px 0' },
    Billing: { background: '#111827', color: '#ffffff', fontWeight: '600', borderRadius: '8px' },
    Integrations: { color: '#22C55E', fontWeight: '700', textDecoration: 'underline', background: 'transparent', borderRadius: '0' },
    Security: { background: 'rgba(34,197,94,0.1)', color: '#059669', fontWeight: '600', borderRadius: '6px', border: '1px solid rgba(34,197,94,0.3)' },
  }

  return (
    <div style={{ padding: '32px', background: '#ffffff', borderRadius: '12px' }}>
      <p style={{ fontSize: '11px', fontWeight: '700', color: '#9ca3af', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '12px' }}>Settings</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        {navItems.map(item => (
          <button
            key={item}
            onClick={() => setActive(item)}
            style={{
              padding: '9px 12px',
              textAlign: 'left',
              cursor: 'pointer',
              fontSize: '14px',
              color: active === item ? (activeStyles[item].color) : '#6b7280',
              background: active === item ? (activeStyles[item].background || 'transparent') : 'transparent',
              border: active === item ? (activeStyles[item].border || 'none') : 'none',
              borderLeft: active === item ? activeStyles[item].borderLeft : (active !== item ? 'none' : undefined),
              borderBottom: active === item ? activeStyles[item].borderBottom : 'none',
              borderRadius: active === item ? activeStyles[item].borderRadius : '8px',
              fontWeight: active === item ? activeStyles[item].fontWeight : '400',
              textDecoration: active === item ? activeStyles[item].textDecoration : 'none',
              transition: 'all 0.15s',
              width: '100%',
            }}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  )
}

function GoodNav() {
  const [active, setActive] = useState('Members')

  return (
    <div style={{ padding: '32px', background: '#ffffff', borderRadius: '12px' }}>
      <p style={{ fontSize: '11px', fontWeight: '700', color: '#9ca3af', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '12px' }}>Settings</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        {navItems.map(item => (
          <button
            key={item}
            onClick={() => setActive(item)}
            style={{
              padding: '9px 12px',
              textAlign: 'left',
              cursor: 'pointer',
              fontSize: '14px',
              color: active === item ? '#6366F1' : '#6b7280',
              background: active === item ? 'rgba(99,102,241,0.08)' : 'transparent',
              border: 'none',
              borderLeft: `2px solid ${active === item ? '#6366F1' : 'transparent'}`,
              borderRadius: '0 6px 6px 0',
              fontWeight: active === item ? '600' : '400',
              transition: 'all 0.15s',
              width: '100%',
            }}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  )
}

// ── Insight 1: Radius tokens — inconsistency feels like different products ──

function RadiusTokenInsight() {
  const components = [
    { label: 'Button', adHoc: '8px', token: '6px' },
    { label: 'Tag / Badge', adHoc: '20px', token: '6px' },
    { label: 'Input', adHoc: '4px', token: '6px' },
    { label: 'Card', adHoc: '16px', token: '10px' },
    { label: 'Modal', adHoc: '12px', token: '10px' },
    { label: 'Dropdown', adHoc: '6px', token: '6px' },
  ]

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '32px',
      marginTop: '64px',
    }}>
      <p style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>
        Design tokens: repetition is a system, not a coincidence
      </p>
      <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '28px' }}>
        Every component you style ad-hoc becomes a liability. When a button has a different radius than a card, tag, and input,
        they feel like they came from <strong style={{ color: 'var(--text-primary)' }}>different products</strong>.
        Define one or two radius tokens and use them everywhere — the result feels like a family.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {[
          { label: 'Ad-hoc radii', color: '#EF4444', useToken: false },
          { label: 'Token-based radii', color: '#22C55E', useToken: true },
        ].map(({ label, color, useToken }) => (
          <div key={label}>
            <span style={{
              display: 'inline-block', marginBottom: '12px',
              fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em',
              padding: '3px 8px', borderRadius: '4px',
              background: `${color}18`, color, textTransform: 'uppercase',
            }}>{label}</span>

            <div style={{ background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '10px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {/* Button */}
              <button style={{ padding: '9px 18px', background: '#6366F1', border: 'none', color: '#fff', borderRadius: useToken ? '6px' : components[0].adHoc, fontSize: '13px', fontWeight: '600', cursor: 'pointer', alignSelf: 'flex-start' }}>
                Get started
              </button>
              {/* Tag */}
              <div style={{ display: 'flex', gap: '6px' }}>
                {['Design', 'Frontend'].map(t => (
                  <span key={t} style={{ fontSize: '11px', fontWeight: '600', color: '#6366F1', background: 'rgba(99,102,241,0.1)', padding: '3px 8px', borderRadius: useToken ? '6px' : components[1].adHoc }}>
                    {t}
                  </span>
                ))}
              </div>
              {/* Input */}
              <input readOnly placeholder="Search…" style={{ padding: '9px 12px', border: '1px solid #d1d5db', borderRadius: useToken ? '6px' : components[2].adHoc, fontSize: '13px', color: '#111827', background: '#fff', width: '100%', boxSizing: 'border-box' }} />
              {/* Card within card */}
              <div style={{ padding: '14px', background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: useToken ? '10px' : components[3].adHoc }}>
                <p style={{ fontSize: '12px', fontWeight: '600', color: '#111827', margin: '0 0 4px' }}>Pro plan</p>
                <p style={{ fontSize: '11px', color: '#6b7280', margin: 0 }}>$49 / month · Unlimited seats</p>
              </div>
            </div>

            {/* Radius annotations */}
            <div style={{ marginTop: '10px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {components.slice(0, 4).map((c) => (
                <span key={c.label} style={{
                  fontSize: '10px', color: useToken ? '#22C55E' : '#EF4444',
                  background: useToken ? 'rgba(34,197,94,0.08)' : 'rgba(239,68,68,0.08)',
                  padding: '2px 6px', borderRadius: '4px', fontFamily: 'monospace',
                }}>
                  {c.label}: {useToken ? c.token : c.adHoc}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '24px', padding: '16px 20px', background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.15)', borderRadius: '8px' }}>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>
          <strong style={{ color: 'var(--text-primary)' }}>The rule:</strong> define two radius values — <code style={{ fontSize: '12px', background: 'rgba(99,102,241,0.1)', color: '#6366F1', padding: '1px 5px', borderRadius: '3px' }}>--radius-sm</code> for tight elements (buttons, tags, inputs) and <code style={{ fontSize: '12px', background: 'rgba(99,102,241,0.1)', color: '#6366F1', padding: '1px 5px', borderRadius: '3px' }}>--radius-md</code> for containers (cards, panels). Use nothing else.
        </p>
      </div>
    </div>
  )
}

// ── Insight 2: Structural repetition — same anatomy, different content ───────

function StructuralRepetitionInsight() {
  const activities = [
    { avatar: 'AC', color: '#6366F1', name: 'Alex Chen', action: 'commented on', target: 'Landing page redesign', time: '2m ago' },
    { avatar: 'SP', color: '#22C55E', name: 'Sara Park', action: 'merged', target: 'feat/dark-mode', time: '14m ago' },
    { avatar: 'DK', color: '#F59E0B', name: 'Dev Kumar', action: 'closed issue', target: '#204 — Button alignment', time: '1h ago' },
  ]

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '32px',
      marginTop: '64px',
    }}>
      <p style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>
        Structural repetition — same anatomy, different content
      </p>
      <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '28px' }}>
        Users learn a pattern from the first item in a list. Every subsequent item should confirm that pattern.
        When the structure varies, users can't scan — they have to <strong style={{ color: 'var(--text-primary)' }}>read each row from scratch</strong>.
        Consistent anatomy turns a list into a scannable feed.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {/* Bad: different structure each row */}
        <div>
          <span style={{ display: 'inline-block', marginBottom: '12px', fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em', padding: '3px 8px', borderRadius: '4px', background: 'rgba(239,68,68,0.1)', color: '#EF4444', textTransform: 'uppercase' }}>
            Different structure each row
          </span>
          <div style={{ background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '10px', overflow: 'hidden' }}>
            {/* Row 1: avatar right, name first, badge */}
            <div style={{ padding: '14px 16px', borderBottom: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ fontSize: '13px', fontWeight: '700', color: '#111827', margin: '0 0 2px' }}>Alex Chen</p>
                <p style={{ fontSize: '11px', color: '#9ca3af', margin: 0 }}>commented · Landing page redesign</p>
              </div>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#6366F1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '11px', fontWeight: '700', color: '#fff' }}>AC</span>
              </div>
            </div>
            {/* Row 2: no avatar, just text inline with badge */}
            <div style={{ padding: '14px 16px', borderBottom: '1px solid #f3f4f6' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '12px', fontWeight: '600', color: '#059669', background: '#d1fae5', padding: '2px 8px', borderRadius: '20px' }}>Merged</span>
                <p style={{ fontSize: '12px', color: '#6b7280', margin: 0 }}>Sara Park merged feat/dark-mode</p>
                <p style={{ fontSize: '11px', color: '#9ca3af', margin: 0 }}>· 14m</p>
              </div>
            </div>
            {/* Row 3: avatar left, time on second line, different layout again */}
            <div style={{ padding: '14px 16px', display: 'flex', gap: '10px', flexDirection: 'column' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '4px', background: '#F59E0B', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ fontSize: '10px', fontWeight: '700', color: '#fff' }}>DK</span>
                </div>
                <p style={{ fontSize: '13px', color: '#111827', margin: 0 }}>Dev Kumar closed issue #204</p>
              </div>
              <p style={{ fontSize: '11px', color: '#9ca3af', margin: 0 }}>Button alignment · 1 hour ago</p>
            </div>
          </div>
        </div>

        {/* Good: same structure every row */}
        <div>
          <span style={{ display: 'inline-block', marginBottom: '12px', fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em', padding: '3px 8px', borderRadius: '4px', background: 'rgba(34,197,94,0.1)', color: '#22C55E', textTransform: 'uppercase' }}>
            Same anatomy every row
          </span>
          <div style={{ background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '10px', overflow: 'hidden' }}>
            {activities.map((a, i) => (
              <div key={a.name} style={{ padding: '12px 16px', borderBottom: i < activities.length - 1 ? '1px solid #f3f4f6' : 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: a.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ fontSize: '11px', fontWeight: '700', color: '#fff' }}>{a.avatar}</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '13px', color: '#111827', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    <strong>{a.name}</strong> {a.action} <span style={{ color: '#6366F1' }}>{a.target}</span>
                  </p>
                </div>
                <span style={{ fontSize: '11px', color: '#9ca3af', flexShrink: 0 }}>{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '16px', fontStyle: 'italic', lineHeight: 1.6 }}>
        The right feed can be scanned in under a second. The left requires reading every row individually — the eye gets no rhythm.
      </p>
    </div>
  )
}

// ── Insight 3: Breaking the pattern is a design move ────────────────────────

function BreakingPatternInsight() {
  const actions = [
    { label: 'Edit profile', primary: false },
    { label: 'Change password', primary: false },
    { label: 'Manage billing', primary: false },
    { label: 'Export data', primary: false },
    { label: 'Upgrade plan', primary: true },
    { label: 'Notification settings', primary: false },
  ]

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '32px',
      marginTop: '64px',
    }}>
      <p style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>
        Breaking the pattern is a design move — use it deliberately
      </p>
      <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '28px' }}>
        Repetition makes a break <strong style={{ color: 'var(--text-primary)' }}>meaningful</strong>.
        A filled button in a sea of ghost buttons demands attention — not because it's loud, but because everything
        else agreed to be quiet. If everything breaks the pattern, nothing stands out.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {/* Bad: all filled, no pattern to break */}
        <div>
          <span style={{ display: 'inline-block', marginBottom: '12px', fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em', padding: '3px 8px', borderRadius: '4px', background: 'rgba(239,68,68,0.1)', color: '#EF4444', textTransform: 'uppercase' }}>
            All filled — nothing pops
          </span>
          <div style={{ background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '10px', overflow: 'hidden' }}>
            {actions.map((a, i) => (
              <div key={a.label} style={{ padding: '11px 16px', borderBottom: i < actions.length - 1 ? '1px solid #f3f4f6' : 'none' }}>
                <button style={{
                  width: '100%', textAlign: 'left', padding: '8px 14px',
                  background: '#111827', border: 'none', borderRadius: '6px',
                  color: '#ffffff', fontSize: '13px', fontWeight: '600', cursor: 'pointer',
                }}>
                  {a.label}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Good: ghost pattern broken by one filled CTA */}
        <div>
          <span style={{ display: 'inline-block', marginBottom: '12px', fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em', padding: '3px 8px', borderRadius: '4px', background: 'rgba(34,197,94,0.1)', color: '#22C55E', textTransform: 'uppercase' }}>
            One break — one clear priority
          </span>
          <div style={{ background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '10px', overflow: 'hidden' }}>
            {actions.map((a, i) => (
              <div key={a.label} style={{ padding: '11px 16px', borderBottom: i < actions.length - 1 ? '1px solid #f3f4f6' : 'none' }}>
                <button style={{
                  width: '100%', textAlign: 'left', padding: '8px 14px',
                  background: a.primary ? 'linear-gradient(135deg, #6366F1, #8B5CF6)' : 'transparent',
                  border: a.primary ? 'none' : '1px solid #e5e7eb',
                  borderRadius: '6px',
                  color: a.primary ? '#ffffff' : '#374151',
                  fontSize: '13px',
                  fontWeight: a.primary ? '700' : '400',
                  cursor: 'pointer',
                }}>
                  {a.label}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ marginTop: '24px', padding: '16px 20px', background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.15)', borderRadius: '8px' }}>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>
          <strong style={{ color: 'var(--text-primary)' }}>The principle:</strong> repetition earns you contrast. The more consistently you apply a pattern, the more power you get when you break it once. This is why primary buttons only work in interfaces that have secondary and tertiary button patterns — without the quieter context, the loud one has nowhere to stand out from.
        </p>
      </div>
    </div>
  )
}

// ── Chapter export ───────────────────────────────────────────────────────────

export default function Repetition() {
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
            <span className="gradient-text">Repetition</span> builds<br />
            the pattern. Pattern builds trust.
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto', fontSize: '16px', lineHeight: 1.6 }}>
            Every time a user encounters the same element styled differently, they spend cognitive energy deciding if it means something new. Consistency eliminates that tax.
          </p>
        </div>
      }
      playground={<RepetitionPlayground />}
      goodBad={
        <GoodBadToggle
          bad={<BadNav />}
          good={<GoodNav />}
          badLabel="Inconsistent active states"
          goodLabel="One pattern, applied everywhere"
        />
      }
      insight={<><RadiusTokenInsight /><StructuralRepetitionInsight /><BreakingPatternInsight /></>}
      takeaway={
        <div style={{ textAlign: 'center', padding: '12px 0 24px' }}>
          <p style={{
            fontSize: 'clamp(18px, 2.5vw, 26px)',
            fontWeight: '700',
            color: 'var(--text-primary)',
            lineHeight: 1.4,
            maxWidth: '620px',
            margin: '0 auto',
          }}>
            "Consistency isn't limiting. It's what makes a break in the pattern feel like a decision."
          </p>
          <p style={{ color: 'var(--text-secondary)', marginTop: '12px', fontSize: '14px' }}>
            Define the system once. Let every component inherit from it. Then break it exactly once, exactly where it matters.
          </p>
        </div>
      }
    />
  )
}
