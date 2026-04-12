import { useState } from 'react'
import { motion } from 'framer-motion'
import ChapterLayout from '../shared/ChapterLayout'
import GoodBadToggle from '../shared/GoodBadToggle'

// ── Playground: snap elements to a shared left edge ─────────────────────────

function AlignmentPlayground() {
  const [aligned, setAligned] = useState(false)
  const [showGuide, setShowGuide] = useState(false)

  // Each element's misalignment offset when broken
  const offsets = [22, 0, 40, 12, 30, 48]

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
    }}>
      {/* Controls */}
      <div style={{
        padding: '18px 28px',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        gap: '10px',
        alignItems: 'center',
      }}>
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => setAligned(!aligned)}
          style={{
            padding: '8px 16px',
            background: aligned ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.1)',
            border: `1px solid ${aligned ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.25)'}`,
            borderRadius: '6px',
            color: aligned ? '#22C55E' : '#EF4444',
            fontSize: '13px', fontWeight: '600', cursor: 'pointer',
          }}
        >
          {aligned ? '← Break alignment' : 'Fix alignment →'}
        </motion.button>
        <button
          onClick={() => setShowGuide(!showGuide)}
          style={{
            padding: '8px 16px',
            background: showGuide ? 'rgba(99,102,241,0.1)' : 'transparent',
            border: `1px solid ${showGuide ? 'rgba(99,102,241,0.35)' : 'var(--border)'}`,
            borderRadius: '6px',
            color: showGuide ? '#6366F1' : 'var(--text-secondary)',
            fontSize: '13px', fontWeight: '500', cursor: 'pointer',
          }}
        >
          {showGuide ? 'Hide guide' : 'Show guide'}
        </button>
        <span style={{ marginLeft: 'auto', fontSize: '12px', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
          {aligned ? 'All elements share a left edge' : 'Elements placed arbitrarily'}
        </span>
      </div>

      {/* Article card */}
      <div style={{ padding: '48px', position: 'relative', background: '#ffffff', minHeight: '280px' }}>

        {/* Guide rail */}
        {showGuide && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{
              position: 'absolute',
              left: '48px', top: '24px', bottom: '24px',
              width: '1px',
              background: 'rgba(99,102,241,0.5)',
              pointerEvents: 'none', zIndex: 10,
            }}
          />
        )}

        {[
          {
            content: (
              <span style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#6366F1' }}>
                Design Systems
              </span>
            ),
            offset: offsets[0],
          },
          {
            content: (
              <h2 style={{ fontSize: '22px', fontWeight: '800', color: '#111827', lineHeight: 1.2, letterSpacing: '-0.02em', margin: 0 }}>
                Why Every Designer Needs a Grid
              </h2>
            ),
            offset: offsets[1],
            mb: 8,
          },
          {
            content: (
              <span style={{ fontSize: '12px', color: '#9ca3af' }}>Sarah Chen · 8 min read</span>
            ),
            offset: offsets[2],
          },
          {
            content: (
              <p style={{ fontSize: '14px', color: '#6b7280', lineHeight: 1.7, maxWidth: '400px', margin: 0 }}>
                The grid isn't a cage, it's a map. When elements share invisible rails, the eye moves through the design without friction.
              </p>
            ),
            offset: offsets[3],
          },
          {
            content: (
              <div style={{ display: 'flex', gap: '8px' }}>
                {['Alignment', 'Typography', 'Layout'].map(tag => (
                  <span key={tag} style={{ fontSize: '11px', color: '#6b7280', background: '#f3f4f6', padding: '3px 8px', borderRadius: '4px' }}>{tag}</span>
                ))}
              </div>
            ),
            offset: offsets[4],
          },
          {
            content: (
              <button style={{ padding: '9px 18px', background: '#111827', border: 'none', borderRadius: '6px', color: 'white', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
                Read article →
              </button>
            ),
            offset: offsets[5],
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            animate={{ marginLeft: aligned ? 0 : item.offset }}
            transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
            style={{ marginBottom: item.mb ?? 14 }}
          >
            {item.content}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

// ── Good / Bad content ───────────────────────────────────────────────────────

function BadForm() {
  return (
    <div style={{ padding: '40px', background: '#ffffff', borderRadius: '12px' }}>
      <h3 style={{ fontSize: '17px', fontWeight: '700', color: '#111827', marginBottom: '24px', marginLeft: '0px' }}>Create account</h3>

      <div style={{ marginBottom: '16px' }}>
        <p style={{ fontSize: '13px', color: '#374151', fontWeight: '500', marginBottom: '6px', marginLeft: '8px' }}>Full name</p>
        <input readOnly placeholder="Jane Doe" style={{ width: '100%', padding: '9px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px', color: '#111827', background: '#fff', boxSizing: 'border-box' }} />
        <p style={{ fontSize: '11px', color: '#9ca3af', marginTop: '4px', marginLeft: '20px' }}>Use your legal name</p>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <p style={{ fontSize: '13px', color: '#374151', fontWeight: '500', marginBottom: '6px', marginLeft: '0px' }}>Email address</p>
        <input readOnly placeholder="jane@example.com" style={{ width: '100%', padding: '9px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px', color: '#111827', background: '#fff', boxSizing: 'border-box', marginLeft: '12px', width: 'calc(100% - 12px)' }} />
        <p style={{ fontSize: '11px', color: '#9ca3af', marginTop: '4px', marginLeft: '4px' }}>We'll never share your email</p>
      </div>

      <div style={{ marginBottom: '24px', display: 'flex', gap: '8px', marginLeft: '14px', alignItems: 'flex-start' }}>
        <input type="checkbox" readOnly style={{ marginTop: '2px' }} />
        <span style={{ fontSize: '13px', color: '#6b7280', lineHeight: 1.5 }}>I agree to the terms and conditions</span>
      </div>

      <div style={{ textAlign: 'center' }}>
        <button style={{ padding: '10px 32px', background: '#111827', border: 'none', borderRadius: '6px', color: 'white', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
          Create account
        </button>
      </div>
    </div>
  )
}

function GoodForm() {
  return (
    <div style={{ padding: '40px', background: '#ffffff', borderRadius: '12px' }}>
      <h3 style={{ fontSize: '17px', fontWeight: '700', color: '#111827', marginBottom: '24px' }}>Create account</h3>

      <div style={{ marginBottom: '16px' }}>
        <p style={{ fontSize: '13px', color: '#374151', fontWeight: '500', marginBottom: '6px' }}>Full name</p>
        <input readOnly placeholder="Jane Doe" style={{ width: '100%', padding: '9px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px', color: '#111827', background: '#fff', boxSizing: 'border-box' }} />
        <p style={{ fontSize: '11px', color: '#9ca3af', marginTop: '4px' }}>Use your legal name</p>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <p style={{ fontSize: '13px', color: '#374151', fontWeight: '500', marginBottom: '6px' }}>Email address</p>
        <input readOnly placeholder="jane@example.com" style={{ width: '100%', padding: '9px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px', color: '#111827', background: '#fff', boxSizing: 'border-box' }} />
        <p style={{ fontSize: '11px', color: '#9ca3af', marginTop: '4px' }}>We'll never share your email</p>
      </div>

      <div style={{ marginBottom: '24px', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
        <input type="checkbox" readOnly style={{ marginTop: '2px' }} />
        <span style={{ fontSize: '13px', color: '#6b7280', lineHeight: 1.5 }}>I agree to the terms and conditions</span>
      </div>

      <button style={{ padding: '10px 32px', background: '#111827', border: 'none', borderRadius: '6px', color: 'white', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'block' }}>
        Create account
      </button>
    </div>
  )
}

// ── Insight 1: Left-edge creates a reading rail ──────────────────────────────

function ReadingRailInsight() {
  const events = [
    { tag: 'Workshop', title: 'Intro to Figma Tokens', date: 'Apr 18, 2–4pm', loc: 'Room 3B · Online', desc: 'Cover variables, theming, and multi-mode token sets end-to-end.' },
    { tag: 'Talk', title: 'Motion Design in Product', date: 'Apr 22, 6pm', loc: 'Main Hall', desc: 'When animation helps and when it hurts — with live examples.' },
  ]

  const badOffsets = [
    [18, 0, 30, 10],   // event 1: [tag, title, date+loc, desc]
    [6, 24, 0, 16],    // event 2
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
        A shared left edge creates a reading rail
      </p>
      <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '28px' }}>
        When elements share no common edge, the eye is forced to hunt horizontally before it can read.
        A consistent left edge gives the eye a <strong style={{ color: 'var(--text-primary)' }}>rail to travel down</strong> — each new item is exactly where expected.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {[
          { label: 'No shared edge', color: '#EF4444', bad: true },
          { label: 'Left-edge aligned', color: '#22C55E', bad: false },
        ].map(({ label, color, bad }) => (
          <div key={label}>
            <span style={{
              display: 'inline-block', marginBottom: '12px',
              fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em',
              padding: '3px 8px', borderRadius: '4px',
              background: `${color}18`, color, textTransform: 'uppercase',
            }}>{label}</span>

            <div style={{
              background: '#ffffff',
              border: `1px solid ${bad ? '#e5e7eb' : '#e5e7eb'}`,
              borderRadius: '10px',
              overflow: 'hidden',
              position: 'relative',
            }}>
              {/* Guide line on good version */}
              {!bad && (
                <div style={{
                  position: 'absolute', left: '20px', top: 0, bottom: 0,
                  width: '1px', background: 'rgba(99,102,241,0.25)', pointerEvents: 'none', zIndex: 1,
                }} />
              )}

              {events.map((ev, ei) => (
                <div key={ev.title} style={{
                  padding: '18px 20px',
                  borderBottom: ei < events.length - 1 ? '1px solid #f3f4f6' : 'none',
                }}>
                  <div style={{ marginLeft: bad ? badOffsets[ei][0] : 0, marginBottom: '4px' }}>
                    <span style={{ fontSize: '9px', fontWeight: '700', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#6366F1', background: 'rgba(99,102,241,0.08)', padding: '2px 6px', borderRadius: '3px' }}>
                      {ev.tag}
                    </span>
                  </div>
                  <div style={{ marginLeft: bad ? badOffsets[ei][1] : 0, marginBottom: '3px' }}>
                    <p style={{ fontSize: '14px', fontWeight: '700', color: '#111827', margin: 0 }}>{ev.title}</p>
                  </div>
                  <div style={{ marginLeft: bad ? badOffsets[ei][2] : 0, marginBottom: '5px' }}>
                    <p style={{ fontSize: '11px', color: '#9ca3af', margin: 0 }}>{ev.date} · {ev.loc}</p>
                  </div>
                  <div style={{ marginLeft: bad ? badOffsets[ei][3] : 0 }}>
                    <p style={{ fontSize: '12px', color: '#6b7280', lineHeight: 1.5, margin: 0 }}>{ev.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Insight 2: Center alignment has a narrow job ─────────────────────────────

function CenterAlignmentInsight() {
  const bodyText = 'Your payment of $49 has been processed. A receipt has been sent to your email address. If you have questions, contact support within 14 days of purchase.'

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '32px',
      marginTop: '64px',
    }}>
      <p style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>
        Centered body text is harder to navigate
      </p>
      <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '28px' }}>
        Centered text creates a <strong style={{ color: 'var(--text-primary)' }}>ragged center</strong> — every line starts at a different horizontal position.
        The eye finishes one line then has to hunt to find the start of the next.
        Left-alignment gives every line the same starting point.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '40px' }}>
        {[
          { label: 'Centered body', color: '#EF4444', textAlign: 'center' },
          { label: 'Left-aligned body', color: '#22C55E', textAlign: 'left' },
        ].map(({ label, color, textAlign }) => (
          <div key={label}>
            <span style={{
              display: 'inline-block', marginBottom: '12px',
              fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em',
              padding: '3px 8px', borderRadius: '4px',
              background: `${color}18`, color, textTransform: 'uppercase',
            }}>{label}</span>
            <div style={{
              background: '#ffffff', border: '1px solid #e5e7eb',
              borderRadius: '10px', padding: '24px',
            }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#f3f4f6', margin: textAlign === 'center' ? '0 auto 14px' : '0 0 14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '18px' }}>✓</span>
              </div>
              <p style={{ fontSize: '15px', fontWeight: '700', color: '#111827', marginBottom: '8px', textAlign }}>
                Payment confirmed
              </p>
              <p style={{ fontSize: '13px', color: '#6b7280', lineHeight: 1.7, textAlign, margin: 0 }}>
                {bodyText}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* When centering works */}
      <div style={{ borderTop: '1px solid var(--border)', paddingTop: '28px' }}>
        <p style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>
          Centering works for standalone, short statements
        </p>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '20px' }}>
          When there's no reading flow — just a label, a number, or a heading — centering signals importance rather than creating confusion.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
          {[
            {
              label: 'Hero heading',
              content: (
                <div style={{ textAlign: 'center', padding: '16px' }}>
                  <p style={{ fontSize: '16px', fontWeight: '800', color: '#111827', lineHeight: 1.2, margin: 0 }}>Ship faster.<br />Break nothing.</p>
                </div>
              ),
            },
            {
              label: 'Stat card',
              content: (
                <div style={{ textAlign: 'center', padding: '16px' }}>
                  <p style={{ fontSize: '28px', fontWeight: '800', color: '#111827', lineHeight: 1, margin: '0 0 4px' }}>4.9</p>
                  <p style={{ fontSize: '11px', color: '#9ca3af', margin: 0 }}>avg. rating</p>
                </div>
              ),
            },
            {
              label: 'Empty state',
              content: (
                <div style={{ textAlign: 'center', padding: '16px' }}>
                  <p style={{ fontSize: '20px', margin: '0 0 4px' }}>📭</p>
                  <p style={{ fontSize: '12px', fontWeight: '600', color: '#111827', margin: '0 0 2px' }}>No messages</p>
                  <p style={{ fontSize: '11px', color: '#9ca3af', margin: 0 }}>You're all caught up</p>
                </div>
              ),
            },
            {
              label: 'CTA button',
              content: (
                <div style={{ textAlign: 'center', padding: '16px' }}>
                  <button style={{ padding: '9px 20px', background: '#111827', border: 'none', borderRadius: '6px', color: 'white', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
                    Get started
                  </button>
                </div>
              ),
            },
          ].map(({ label, content }) => (
            <div key={label}>
              <p style={{ fontSize: '10px', fontWeight: '600', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px', textAlign: 'center' }}>{label}</p>
              <div style={{ background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
                {content}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Insight 3: Baseline alignment for mixed-size text ────────────────────────

function BaselineInsight() {
  const PriceDisplay = ({ alignItems, label, color, note }) => (
    <div>
      <span style={{
        display: 'inline-block', marginBottom: '12px',
        fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em',
        padding: '3px 8px', borderRadius: '4px',
        background: `${color}18`, color, textTransform: 'uppercase',
      }}>{label}</span>
      <div style={{ background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '10px', padding: '28px 24px' }}>
        <div style={{ display: 'flex', alignItems, gap: '2px', marginBottom: '20px' }}>
          <span style={{ fontSize: '15px', fontWeight: '700', color: '#374151' }}>$</span>
          <span style={{ fontSize: '52px', fontWeight: '800', color: '#111827', lineHeight: 1, letterSpacing: '-0.03em' }}>49</span>
          <span style={{ fontSize: '14px', color: '#9ca3af', marginLeft: '2px' }}>/mo</span>
        </div>
        <div style={{ display: 'flex', alignItems, gap: '4px' }}>
          <span style={{ fontSize: '28px', fontWeight: '800', color: '#111827', lineHeight: 1 }}>1.2k</span>
          <span style={{ fontSize: '13px', color: '#6b7280' }}>reviews</span>
        </div>
      </div>
      <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '8px', fontStyle: 'italic' }}>{note}</p>
    </div>
  )

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '32px',
      marginTop: '64px',
    }}>
      <p style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>
        Mixed-size inline text needs a shared baseline
      </p>
      <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '28px' }}>
        When small and large text sit inline — prices, stats, unit labels — they share the same <strong style={{ color: 'var(--text-primary)' }}>visual floor</strong>.
        Top-aligning them makes the layout look like a sizing accident.
        Baseline-aligning them makes it look intentional and composed.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <PriceDisplay
          alignItems="flex-start"
          label="Top aligned"
          color="#EF4444"
          note='"$" and "/mo" float at the top — looks unintentional'
        />
        <PriceDisplay
          alignItems="baseline"
          label="Baseline aligned"
          color="#22C55E"
          note='All text sits on the same floor — looks designed'
        />
      </div>
    </div>
  )
}

// ── Chapter export ───────────────────────────────────────────────────────────

export default function Alignment() {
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
            <span className="gradient-text">Alignment</span> creates<br />
            invisible structure.
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto', fontSize: '16px', lineHeight: 1.6 }}>
            Nothing should be placed arbitrarily. Every element should have a visual connection to something else on the page.
          </p>
        </div>
      }
      playground={<AlignmentPlayground />}
      goodBad={
        <GoodBadToggle
          bad={<BadForm />}
          good={<GoodForm />}
          badLabel="Random placement"
          goodLabel="Grid-aligned"
        />
      }
      insight={<><ReadingRailInsight /><CenterAlignmentInsight /><BaselineInsight /></>}
      takeaway={
        <div style={{ textAlign: 'center', padding: '12px 0 24px' }}>
          <p style={{
            fontSize: 'clamp(18px, 2.5vw, 26px)',
            fontWeight: '700',
            color: 'var(--text-primary)',
            lineHeight: 1.4,
            maxWidth: '600px',
            margin: '0 auto',
          }}>
            "If you can draw a line through it, it belongs together. If you can't, it doesn't."
          </p>
          <p style={{ color: 'var(--text-secondary)', marginTop: '12px', fontSize: '14px' }}>
            Alignment is not a visual preference — it's a communication tool.
          </p>
        </div>
      }
    />
  )
}
