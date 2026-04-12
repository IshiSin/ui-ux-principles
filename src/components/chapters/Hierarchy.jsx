import { useState } from 'react'
import { Folder, Bell, Settings, User } from 'lucide-react'
import ChapterLayout from '../shared/ChapterLayout'

// Side-by-side pricing card comparison
function PricingComparison() {
  const features = ['Unlimited projects', 'Priority support', 'Custom domain']

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '24px',
    }}>
      {/* No Hierarchy */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px',
        }}>
          <span style={{
            fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em',
            textTransform: 'uppercase', padding: '3px 8px', borderRadius: '4px',
            background: 'rgba(239,68,68,0.1)', color: '#EF4444',
          }}>No Hierarchy</span>
        </div>
        <div style={{
          background: '#1a1a24',
          border: '1px solid #2a2a35',
          borderRadius: '12px',
          padding: '36px',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}>
          <p style={{ fontSize: '14px', fontWeight: '400', color: '#aaa', marginBottom: '12px' }}>Pro Plan</p>
          <div style={{ marginBottom: '16px' }}>
            <span style={{ fontSize: '14px', fontWeight: '400', color: '#aaa' }}>$29</span>
            <span style={{ fontSize: '14px', color: '#aaa', marginLeft: '4px' }}>/month</span>
          </div>
          <div style={{ marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {features.map(f => (
              <p key={f} style={{ fontSize: '14px', color: '#aaa', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: '#aaa', fontSize: '14px' }}>✓</span> {f}
              </p>
            ))}
          </div>
          <button style={{
            width: '100%', padding: '10px',
            background: '#2a2a35', border: '1px solid #3a3a45',
            borderRadius: '6px', color: '#aaa',
            fontSize: '14px', fontWeight: '400', cursor: 'pointer',
          }}>Get Started</button>
        </div>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '10px', lineHeight: 1.6, textAlign: 'center' }}>
          Every element is the same size, weight, and color. Nothing stands out, the eye has no entry point.
        </p>
      </div>

      {/* Clear Hierarchy */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px',
        }}>
          <span style={{
            fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em',
            textTransform: 'uppercase', padding: '3px 8px', borderRadius: '4px',
            background: 'rgba(34,197,94,0.1)', color: '#22C55E',
          }}>Clear Hierarchy</span>
        </div>
        <div style={{
          background: '#1a1030',
          border: '1px solid rgba(124,58,237,0.4)',
          borderRadius: '12px',
          padding: '36px',
          flex: 1,
        }}>
          <p style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '0.1em', color: '#a78bfa', textTransform: 'uppercase', marginBottom: '12px' }}>Pro Plan</p>
          <div style={{ marginBottom: '16px' }}>
            <span style={{ fontSize: '40px', fontWeight: '800', color: '#F0F0F5', letterSpacing: '-0.03em' }}>$29</span>
            <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.45)', marginLeft: '4px' }}>/month</span>
          </div>
          <div style={{ marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {features.map(f => (
              <p key={f} style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: '#34d399', fontSize: '14px' }}>✓</span> {f}
              </p>
            ))}
          </div>
          <button style={{
            width: '100%', padding: '11px',
            background: 'linear-gradient(135deg, #7C3AED, #EC4899)',
            border: 'none', borderRadius: '8px',
            color: 'white', fontSize: '14px', fontWeight: '700', cursor: 'pointer',
          }}>Get Started →</button>
        </div>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '10px', lineHeight: 1.6, textAlign: 'center' }}>
          Weight, size, color, and contrast each do different jobs. The price leads, the plan label anchors, the button closes.
        </p>
      </div>
    </div>
  )
}

// ── Design Insight: Font weight + color vs size alone ──────────────────────

// Shared mock: a user profile card rendered in two different hierarchy strategies
function ProfileCard({ strategy }) {
  const sizeOnly = strategy === 'size'

  // Size-only strategy: huge name, tiny everything else
  const nameStyle = sizeOnly
    ? { fontSize: '34px', fontWeight: '400', color: '#F0F0F5', lineHeight: 1.1, marginBottom: '6px' }
    : { fontSize: '20px', fontWeight: '800', color: '#F0F0F5', lineHeight: 1.1, marginBottom: '6px' }

  const roleStyle = sizeOnly
    ? { fontSize: '11px', fontWeight: '400', color: '#8888A0', marginBottom: '14px' }
    : { fontSize: '14px', fontWeight: '500', color: '#a78bfa', marginBottom: '14px' }

  const statsLabelStyle = sizeOnly
    ? { fontSize: '9px', fontWeight: '400', color: '#8888A0', textTransform: 'uppercase' }
    : { fontSize: '10px', fontWeight: '700', color: '#8888A0', textTransform: 'uppercase', letterSpacing: '0.08em' }

  const statsValueStyle = sizeOnly
    ? { fontSize: '22px', fontWeight: '400', color: '#F0F0F5' }
    : { fontSize: '18px', fontWeight: '800', color: '#F0F0F5' }

  const bioStyle = sizeOnly
    ? { fontSize: '9px', fontWeight: '400', color: '#8888A0', lineHeight: 1.5 }
    : { fontSize: '13px', fontWeight: '400', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }

  return (
    <div style={{
      background: '#14141B',
      border: '1px solid #2A2A35',
      borderRadius: '14px',
      padding: '32px',
      width: '240px',
    }}>
      {/* Avatar */}
      <div style={{
        width: '48px', height: '48px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
        marginBottom: '14px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '20px', fontWeight: '700', color: 'white',
      }}>
        A
      </div>

      <p style={nameStyle}>Alex Rivera</p>
      <p style={roleStyle}>Senior Product Designer</p>

      {/* Stats row */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '14px' }}>
        {[{ label: 'Projects', val: '42' }, { label: 'Followers', val: '1.2k' }].map(s => (
          <div key={s.label}>
            <p style={statsValueStyle}>{s.val}</p>
            <p style={statsLabelStyle}>{s.label}</p>
          </div>
        ))}
      </div>

      <p style={bioStyle}>
        Crafting digital products that balance beauty with usability.
      </p>
    </div>
  )
}

// Side-by-side with annotation callouts
function FontWeightVsSize() {
  const [hovered, setHovered] = useState(null)

  const panels = [
    {
      id: 'size',
      label: 'Size-only hierarchy',
      badge: 'Common mistake',
      badgeColor: '#EF4444',
      notes: [
        { text: '34px, way too large just to signal importance' },
        { text: '9px, unreadably small for secondary info' },
        { text: '9px body, strains eyes, feels unpolished' },
      ],
    },
    {
      id: 'weight',
      label: 'Weight + color hierarchy',
      badge: 'Better approach',
      badgeColor: '#22C55E',
      notes: [
        { text: '20px + 800 weight, reasonable size, bold contrast does the work' },
        { text: '14px accent color, color alone creates the secondary tier' },
        { text: '13px muted, comfortable to read, clearly subordinate' },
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
      {/* Intro copy */}
      <div style={{ marginBottom: '28px' }}>
        <p style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px' }}>
          Don't let font size carry the whole load
        </p>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          Leaning on size alone pushes primary text too large and secondary text dangerously small.
          Font <strong style={{ color: 'var(--text-primary)' }}>weight</strong> and{' '}
          <strong style={{ color: 'var(--text-primary)' }}>color</strong> can signal importance
          just as clearly, at sizes that actually feel comfortable.
        </p>
      </div>

      {/* Side-by-side cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
        {/* Headers row — centered over their cards */}
        {panels.map(panel => (
          <div key={`header-${panel.id}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
            <span style={{
              fontSize: '11px', fontWeight: '700', letterSpacing: '0.08em',
              padding: '3px 8px', borderRadius: '4px',
              background: `${panel.badgeColor}22`,
              color: panel.badgeColor,
              textTransform: 'uppercase',
              flexShrink: 0,
            }}>
              {panel.badge}
            </span>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{panel.label}</p>
          </div>
        ))}

        {/* Cards row — centered under their headers */}
        {panels.map(panel => (
          <div
            key={`card-${panel.id}`}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            {/* Inner wrapper is the positioning context for callouts */}
            <div
              style={{ position: 'relative', display: 'inline-block' }}
              onMouseEnter={() => setHovered(panel.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <ProfileCard strategy={panel.id} />

              {/* Annotation callouts on hover */}
              {hovered === panel.id && (
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: '260px',
                    width: '185px',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-evenly',
                    pointerEvents: 'none',
                    zIndex: 10,
                  }}
                >
                  {panel.notes.map((note, i) => (
                    <div
                      key={i}
                      style={{
                        background: '#0A0A0F',
                        border: `1px solid ${panel.badgeColor}55`,
                        borderRadius: '8px',
                        padding: '8px 10px',
                        fontSize: '11px',
                        color: 'rgba(255,255,255,0.65)',
                        lineHeight: 1.5,
                        boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
                      }}
                    >
                      <span style={{ color: panel.badgeColor, fontWeight: '700', display: 'block', marginBottom: '2px' }}>
                        {i === 0 ? 'Primary' : i === 1 ? 'Secondary' : 'Body'}
                      </span>
                      {note.text}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Rule summary strip */}
      <div style={{
        marginTop: '32px',
        padding: '16px 20px',
        background: 'rgba(99,102,241,0.08)',
        border: '1px solid rgba(99,102,241,0.2)',
        borderRadius: '10px',
        display: 'flex',
        gap: '32px',
        flexWrap: 'wrap',
      }}>
        {[
          { signal: 'Font size', use: 'Only for the 1–2 biggest jumps in tier', ok: false },
          { signal: 'Font weight', use: 'Bold (700–900) for primary, regular for secondary', ok: true },
          { signal: 'Color / opacity', use: 'Full contrast primary, muted/accent secondary', ok: true },
        ].map(row => (
          <div key={row.signal} style={{ flex: '1', minWidth: '160px' }}>
            <p style={{
              fontSize: '11px', fontWeight: '700', color: row.ok ? '#22C55E' : '#EF4444',
              textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px',
            }}>
              {row.ok ? '✓ ' : '⚠ '}{row.signal}
            </p>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{row.use}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Design Insight: reduce contrast relative to the background ──────────────

// The same notification card rendered three different ways
function NotifCard({ variant }) {
  // bg is a deep indigo for all colored variants
  const isWhite = variant === 'white'

  const containerStyle = isWhite
    ? { background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '14px', padding: '22px 24px', width: '220px' }
    : { background: '#4338ca', borderRadius: '14px', padding: '22px 24px', width: '220px' }

  const tagBg = isWhite ? '#ede9fe' : 'rgba(255,255,255,0.15)'
  const tagColor = isWhite ? '#6d28d9' : 'rgba(255,255,255,0.9)'

  let primaryColor, secondaryColor, metaColor

  if (isWhite) {
    primaryColor   = '#111827'
    secondaryColor = '#6b7280'   // grey, works because grey IS closer to white
    metaColor      = '#9ca3af'
  } else if (variant === 'opacity') {
    primaryColor   = '#ffffff'
    secondaryColor = 'rgba(255,255,255,0.45)'  // white + opacity, looks washed/disabled
    metaColor      = 'rgba(255,255,255,0.3)'
  } else {
    // variant === 'tinted'
    primaryColor   = '#ffffff'
    secondaryColor = '#a5b4fc'   // indigo-tinted, sits between bg and white
    metaColor      = '#818cf8'
  }

  return (
    <div style={containerStyle}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
        <span style={{
          fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em',
          textTransform: 'uppercase', padding: '3px 8px', borderRadius: '4px',
          background: tagBg, color: tagColor,
        }}>
          Update
        </span>
        <span style={{ fontSize: '11px', color: metaColor }}>2 min ago</span>
      </div>

      <p style={{ fontSize: '14px', fontWeight: '700', color: primaryColor, lineHeight: 1.4, marginBottom: '6px' }}>
        New dashboard features are live
      </p>
      <p style={{ fontSize: '12px', color: secondaryColor, lineHeight: 1.6, marginBottom: '16px' }}>
        Charts, export, and real-time filters have all been updated this release.
      </p>

      <div style={{ display: 'flex', gap: '8px' }}>
        <button style={{
          padding: '7px 14px', borderRadius: '6px', border: 'none', cursor: 'pointer',
          background: isWhite ? '#4f46e5' : 'rgba(255,255,255,0.18)',
          color: '#fff', fontSize: '12px', fontWeight: '600',
        }}>
          View
        </button>
        <button style={{
          padding: '7px 14px', borderRadius: '6px', cursor: 'pointer',
          background: 'transparent',
          border: isWhite ? '1px solid #e5e7eb' : '1px solid rgba(255,255,255,0.2)',
          color: secondaryColor, fontSize: '12px', fontWeight: '500',
        }}>
          Dismiss
        </button>
      </div>
    </div>
  )
}

function ContrastOnBackground() {
  const columns = [
    {
      variant: 'white',
      badge: 'White bg',
      badgeColor: '#6366F1',
      title: 'Grey works here',
      desc: 'Grey sits between white and black, it reduces contrast relative to the background, so it reads as secondary.',
      verdict: 'neutral',
    },
    {
      variant: 'opacity',
      badge: 'Colored bg, opacity',
      badgeColor: '#EF4444',
      title: 'Tempting shortcut',
      desc: 'White text at low opacity feels logical, but the blended result looks flat, washed out, often mistaken for disabled.',
      verdict: 'bad',
    },
    {
      variant: 'tinted',
      badge: 'Colored bg, tinted',
      badgeColor: '#22C55E',
      title: 'Tint from the background',
      desc: "Pick a lighter shade from the background's own hue. It reduces contrast without losing vibrancy or looking broken.",
      verdict: 'good',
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
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <p style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>
          Grey text only works on white backgrounds
        </p>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          Text reads as <strong style={{ color: 'var(--text-primary)' }}>secondary</strong> when it has lower contrast with the background than the primary text — not because it's grey.
          On a white surface, grey achieves this naturally. On a coloured surface, grey loses that relationship: it can look disabled, broken, or just wrong.
          The fix: use a <strong style={{ color: 'var(--text-primary)' }}>tint of the background hue</strong> — it reduces contrast while staying in harmony with the surface.
        </p>
      </div>

      {/* Three-column comparison */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: '0 28px',
      }}>
        {/* Row 1: badges */}
        {columns.map(col => (
          <div key={`badge-${col.variant}`} style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
            <span style={{
              fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em',
              padding: '3px 8px', borderRadius: '4px',
              background: `${col.badgeColor}22`, color: col.badgeColor,
              textTransform: 'uppercase',
            }}>
              {col.badge}
            </span>
          </div>
        ))}

        {/* Row 2: cards */}
        {columns.map(col => (
          <div key={`card-${col.variant}`}>
            <NotifCard variant={col.variant} />
          </div>
        ))}

        {/* Row 3: verdicts */}
        {columns.map(col => (
          <div key={`verdict-${col.variant}`} style={{ marginTop: '10px', display: 'flex', alignItems: 'center' }}>
            {(() => {
              const cfg = col.verdict === 'good'
                ? { bg: 'rgba(34,197,94,0.1)', border: 'rgba(34,197,94,0.3)', color: '#22C55E', label: '✓ Looks correct' }
                : col.verdict === 'bad'
                ? { bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.3)', color: '#EF4444', label: '✗ Looks disabled' }
                : { bg: 'rgba(99,102,241,0.1)', border: 'rgba(99,102,241,0.3)', color: '#6366F1', label: '✓ Reads as secondary' }
              return (
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '5px',
                  padding: '4px 10px', borderRadius: '20px',
                  background: cfg.bg, border: `1px solid ${cfg.border}`,
                }}>
                  <span style={{ fontSize: '11px', color: cfg.color, fontWeight: '600' }}>{cfg.label}</span>
                </div>
              )
            })()}
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Design Insight: contrast and weight as emphasis tools ──

function ContrastWeightInsight() {
  const iconItems = [
    { Icon: Folder, label: 'Projects', sub: '4 active' },
    { Icon: Bell, label: 'Notifications', sub: '2 unread' },
    { Icon: Settings, label: 'Settings', sub: 'General' },
    { Icon: User, label: 'Profile', sub: 'Edit info' },
  ]

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '32px',
      marginTop: '64px',
    }}>

      {/* ── Section 1: Icons + contrast ── */}
      <div style={{ marginBottom: '48px' }}>
        <p style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>
          Lower contrast de-emphasizes without removing
        </p>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '24px' }}>
          Icons next to text are usually <strong style={{ color: 'var(--text-primary)' }}>supporting actors</strong>, not the headline.
          When they're rendered at full contrast they compete — the eye can't tell what to focus on.
          Dropping their contrast makes them visually recede, so the <strong style={{ color: 'var(--text-primary)' }}>label becomes primary</strong> without hiding the icon.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          {[
            { label: 'Full contrast icons', color: '#EF4444', iconOpacity: 1 },
            { label: 'De-emphasized icons', color: '#22C55E', iconOpacity: 0.35 },
          ].map(({ label, color, iconOpacity }) => (
            <div key={label}>
              <span style={{
                display: 'inline-block', marginBottom: '12px',
                fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em',
                padding: '3px 8px', borderRadius: '4px',
                background: `${color}18`, color, textTransform: 'uppercase',
              }}>{label}</span>
              <div style={{
                background: '#ffffff',
                border: '1px solid #e5e7eb',
                borderRadius: '10px',
                overflow: 'hidden',
              }}>
                {iconItems.map(({ Icon, label: itemLabel, sub }, i) => (
                  <div key={itemLabel} style={{
                    display: 'flex', alignItems: 'center', gap: '12px',
                    padding: '12px 16px',
                    borderBottom: i < iconItems.length - 1 ? '1px solid #f3f4f6' : 'none',
                  }}>
                    <Icon size={16} fill="#111827" stroke="none" style={{ opacity: iconOpacity, flexShrink: 0 }} />
                    <div>
                      <p style={{ fontSize: '13px', fontWeight: '500', color: '#111827', margin: 0 }}>{itemLabel}</p>
                      <p style={{ fontSize: '11px', color: '#6b7280', margin: 0 }}>{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Section 2: Weight vs darkness ── */}
      <div style={{ borderTop: '1px solid var(--border)', paddingTop: '36px' }}>
        <p style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>
          Increase weight, not darkness, to add emphasis softly
        </p>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '24px' }}>
          When a border or divider feels too invisible, the instinct is to darken it.
          But a darker border on a light background can look <strong style={{ color: 'var(--text-primary)' }}>harsh and noisy</strong> — it draws too much attention to itself.
          Making it <strong style={{ color: 'var(--text-primary)' }}>thicker at the same light colour</strong> adds presence and structure without the visual noise.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          {[
            {
              label: 'Darker border', color: '#EF4444',
              borderColor: '#9ca3af', borderWidth: '1px',
              note: 'Feels harsh — competes with content',
            },
            {
              label: 'Thicker, soft border', color: '#22C55E',
              borderColor: '#e5e7eb', borderWidth: '3px',
              note: 'Feels structured — border stays soft',
            },
          ].map(({ label, color, borderColor, borderWidth, note }) => (
            <div key={label}>
              <span style={{
                display: 'inline-block', marginBottom: '12px',
                fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em',
                padding: '3px 8px', borderRadius: '4px',
                background: `${color}18`, color, textTransform: 'uppercase',
              }}>{label}</span>
              <div style={{
                background: '#ffffff',
                borderRadius: '10px',
                overflow: 'hidden',
                border: '1px solid #e5e7eb',
              }}>
                <div style={{ padding: '16px 20px' }}>
                  <p style={{ fontSize: '13px', fontWeight: '700', color: '#111827', marginBottom: '2px' }}>Billing</p>
                  <p style={{ fontSize: '12px', color: '#6b7280' }}>Pro plan · $12/mo</p>
                </div>
                <div style={{ height: borderWidth, background: borderColor }} />
                <div style={{ padding: '16px 20px' }}>
                  <p style={{ fontSize: '13px', fontWeight: '700', color: '#111827', marginBottom: '2px' }}>Members</p>
                  <p style={{ fontSize: '12px', color: '#6b7280' }}>3 seats used</p>
                </div>
                <div style={{ height: borderWidth, background: borderColor }} />
                <div style={{ padding: '16px 20px' }}>
                  <p style={{ fontSize: '13px', fontWeight: '700', color: '#111827', marginBottom: '2px' }}>Security</p>
                  <p style={{ fontSize: '12px', color: '#6b7280' }}>2FA enabled</p>
                </div>
              </div>
              <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '8px', fontStyle: 'italic' }}>{note}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

// ── Design Insight: data hierarchy, don't flatten everything into label: value ──

function DataLabelInsight() {
  const notes = [
    'Vary size and weight to create a visual entry point',
    'Email format is self-labelling — no prefix needed',
    'A badge communicates status without "Status: Shipped"',
    '$89.97 is obviously a price — the label is noise',
    'Embed context in the value: "12 left in stock", not "In stock: 12"',
  ]

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '32px',
      marginTop: '64px',
    }}>
      {/* Intro */}
      <div style={{ marginBottom: '28px' }}>
        <p style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px' }}>
          Don't flatten data into <code style={{ fontFamily: 'var(--font-mono)', fontSize: '15px', background: 'rgba(194,74,0,0.08)', padding: '1px 6px', borderRadius: '4px', color: 'var(--accent-start)' }}>label: value</code> pairs
        </p>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          Every piece of data gets equal visual weight — and equal emphasis is no emphasis. Most of the time,
          {' '}<strong style={{ color: 'var(--text-primary)' }}>format and context do the labelling job for you.</strong>
        </p>
      </div>

      {/* Side-by-side cards with annotations below */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 28px' }}>
        {/* Row 1: labels */}
        {[
          { label: 'Naive label: value', color: '#EF4444' },
          { label: 'Hierarchy-aware', color: '#22C55E' },
        ].map(({ label, color }) => (
          <div key={label} style={{ marginBottom: '12px' }}>
            <span style={{
              fontSize: '11px', fontWeight: '700', letterSpacing: '0.08em',
              padding: '3px 10px', borderRadius: '4px',
              background: `${color}18`, color,
              textTransform: 'uppercase',
            }}>
              {label}
            </span>
          </div>
        ))}

        {/* Row 2: cards — flex column so style={{ flex:1 }} makes them fill equal height */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <NaiveOrderCard style={{ flex: 1 }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <DesignedOrderCard style={{ flex: 1 }} />
        </div>

        {/* Row 3: shared annotations spanning both columns */}
        <div style={{ gridColumn: '1 / -1', marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '7px' }}>
          {notes.map((text, i) => (
            <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--text-secondary)', opacity: 0.5, flexShrink: 0, minWidth: '16px' }}>{i + 1}</span>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Embed clarification in the value, before/after examples */}
      <div style={{
        borderTop: '1px solid var(--border)',
        paddingTop: '28px',
        marginTop: '40px',
      }}>
        <p style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>
          When you do need clarification, embed it in the value
        </p>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '20px' }}>
          Sometimes the format alone isn't enough. Rather than prepending a label, weave the context into the value itself.
          The result reads more naturally and keeps hierarchy intact.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '12px' }}>
          {[
            { before: 'In stock: 12', after: '12 left in stock' },
            { before: 'Bedrooms: 3', after: '3 bedrooms' },
            { before: 'Rating: 4.5', after: '4.5 out of 5' },
            { before: 'Distance: 2.4 mi', after: '2.4 miles away' },
            { before: 'Duration: 45 min', after: '45 min read' },
            { before: 'Members: 1,240', after: '1,240 members' },
          ].map(({ before, after }) => (
            <div key={before} style={{
              background: 'var(--bg-primary)',
              border: '1px solid var(--border)',
              borderRadius: '10px',
              padding: '14px 16px',
              display: 'flex',
              gap: '12px',
              alignItems: 'center',
            }}>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '10px', fontWeight: '700', color: '#EF4444', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Before</p>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>{before}</p>
              </div>
              <span style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>→</span>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '10px', fontWeight: '700', color: '#22C55E', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>After</p>
                <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)' }}>{after}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function NaiveOrderCard({ style }) {
  const rows = [
    ['Customer', 'Jane Doe'],
    ['Email', 'janedoe@example.com'],
    ['Phone', '(555) 765-4321'],
    ['Order #', 'ORD-2847'],
    ['Status', 'Shipped'],
    ['Items', '3 items'],
    ['Total', '$89.97'],
    ['In stock', '12 units'],
    ['Ships by', 'Apr 14, 2026'],
  ]
  return (
    <div style={{
      background: '#ffffff',
      border: '1px solid #e5e7eb',
      borderRadius: '12px',
      padding: '20px',
      ...style,
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {rows.map(([label, value]) => (
          <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '13px', color: '#6b7280', flexShrink: 0 }}>{label}:</span>
            <span style={{ fontSize: '13px', color: '#111827', textAlign: 'right' }}>{value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function DesignedOrderCard({ style }) {
  return (
    <div style={{
      background: '#ffffff',
      border: '1px solid #e5e7eb',
      borderRadius: '12px',
      padding: '20px',
      ...style,
    }}>
      {/* Primary, who */}
      <div style={{ marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #f3f4f6' }}>
        <p style={{ fontSize: '18px', fontWeight: '800', color: '#111827', letterSpacing: '-0.01em', marginBottom: '2px' }}>Jane Doe</p>
        <p style={{ fontSize: '13px', color: '#6b7280', marginBottom: '1px' }}>janedoe@example.com</p>
        <p style={{ fontSize: '13px', color: '#6b7280' }}>(555) 765-4321</p>
      </div>

      {/* Order meta */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
        <span style={{ fontSize: '12px', fontFamily: 'monospace', color: '#6b7280', background: '#f9fafb', padding: '3px 8px', borderRadius: '4px', border: '1px solid #e5e7eb' }}>
          #ORD-2847
        </span>
        <span style={{ fontSize: '11px', fontWeight: '700', color: '#059669', background: '#d1fae5', padding: '3px 10px', borderRadius: '20px' }}>
          Shipped
        </span>
      </div>

      {/* Price, hero data */}
      <div style={{ marginBottom: '14px' }}>
        <span style={{ fontSize: '28px', fontWeight: '800', color: '#111827', letterSpacing: '-0.02em' }}>$89.97</span>
        <span style={{ fontSize: '13px', color: '#9ca3af', marginLeft: '6px' }}>· 3 items</span>
      </div>

      {/* Embedded clarifications */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <p style={{ fontSize: '12px', color: '#6b7280' }}>12 left in stock</p>
        <p style={{ fontSize: '12px', color: '#6b7280' }}>Ships Apr 14, 2026</p>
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
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(36px, 5.5vw, 64px)',
            fontWeight: '700',
            fontStyle: 'italic',
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            marginBottom: '20px',
            color: 'var(--text-primary)',
          }}>
            <span className="gradient-text">Hierarchy</span> tells the user<br />
            what to look at first, second, and last.
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto' }}>
            Without visual hierarchy, everything competes for attention, which means nothing wins.
          </p>
        </div>
      }
insight={<><PricingComparison /><FontWeightVsSize /><ContrastOnBackground /><ContrastWeightInsight /><DataLabelInsight /></>}
    />
  )
}
