import { useState } from 'react'
import ChapterLayout from '../shared/ChapterLayout'

// ── 1. Top-level: Uniform spacing vs. grouped spacing ─────────────────────

function SignupForm({ mode }) {
  const uniform = mode === 'uniform'

  const fields = [
    { label: 'Full Name', placeholder: 'Alex Rivera', hint: 'Keep it professional' },
    { label: 'Email Address', placeholder: 'alex@work.com', hint: 'Work email preferred' },
    { label: 'Password', placeholder: '••••••••', hint: 'Minimum 8 characters' },
  ]

  // Uniform: every gap is 14px — label is equidistant from its input AND the hint above
  // Grouped: label→input = 4px, input→hint = 3px, group→group = 24px
  const labelGap    = uniform ? '14px' : '4px'
  const inputGap    = uniform ? '14px' : '3px'
  const groupGap    = uniform ? '14px' : '24px'
  const titleGap    = uniform ? '14px' : '28px'

  return (
    <div style={{
      background: '#14141B',
      border: uniform ? '1px solid #2A2A35' : '1px solid rgba(99,102,241,0.15)',
      borderRadius: '14px',
      padding: '28px 24px',
    }}>
      <p style={{
        fontSize: '15px', fontWeight: '700', color: '#F0F0F5',
        marginBottom: titleGap,
      }}>
        Create account
      </p>

      {fields.map(({ label, placeholder, hint }) => (
        <div key={label} style={{ marginBottom: groupGap }}>
          <p style={{
            fontSize: '12px', fontWeight: '600', color: uniform ? '#8888A0' : '#F0F0F5',
            marginBottom: labelGap,
          }}>
            {label}
          </p>
          <div style={{
            background: '#0A0A0F', border: '1px solid #2A2A35', borderRadius: '6px',
            padding: '9px 12px', marginBottom: inputGap,
          }}>
            <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '13px' }}>{placeholder}</span>
          </div>
          <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)' }}>{hint}</p>
        </div>
      ))}

      <button style={{
        width: '100%', padding: '10px',
        background: uniform
          ? '#2A2A35'
          : 'linear-gradient(135deg, #6366F1, #8B5CF6)',
        border: uniform ? '1px solid #3A3A45' : 'none',
        borderRadius: '8px',
        color: uniform ? '#8888A0' : 'white',
        fontSize: '13px', fontWeight: '700', cursor: 'pointer',
      }}>
        {uniform ? 'Create Account' : 'Create Account →'}
      </button>
    </div>
  )
}

function ProximityComparison() {
  const [hovered, setHovered] = useState(null)

  const panels = [
    {
      mode: 'uniform',
      badge: 'Uniform Spacing',
      badgeColor: '#EF4444',
      notes: [
        { label: 'Label → Input', text: '14px gap — same as every other gap on the screen' },
        { label: 'Input → Hint', text: '14px gap — the hint feels unrelated to its input' },
        { label: 'Group → Group', text: '14px gap — impossible to tell where one field ends and next begins' },
        { label: 'Result', text: 'A flat list of 9 equal elements. No groups form in the eye.' },
      ],
      desc: 'Every element is 14px from the next. The label is as far from its own input as it is from the hint above. No natural groups form.',
    },
    {
      mode: 'grouped',
      badge: 'Grouped Spacing',
      badgeColor: '#22C55E',
      notes: [
        { label: 'Label → Input', text: '4px gap — label clings to its own input, unmistakably owned' },
        { label: 'Input → Hint', text: '3px gap — hint is visually part of the same chunk' },
        { label: 'Group → Group', text: '24px gap — 6× larger than within-group gap, clear section break' },
        { label: 'Result', text: 'Three distinct chunks. No borders. No backgrounds. Pure space.' },
      ],
      desc: 'Tight 4px label-to-input, 3px input-to-hint, then a 24px gap before the next group. Three distinct chunks form without any borders.',
    },
  ]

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
            <SignupForm mode={mode} />

            {hovered === mode && (
              <div style={{
                position: 'absolute', top: 0,
                left: mode === 'uniform' ? 'calc(100% + 12px)' : 'auto',
                right: mode === 'grouped' ? 'calc(100% + 12px)' : 'auto',
                width: '194px',
                display: 'flex', flexDirection: 'column', gap: '7px',
                pointerEvents: 'none', zIndex: 10,
              }}>
                {notes.map((note, i) => (
                  <div key={i} style={{
                    background: '#0A0A0F',
                    border: `1px solid ${badgeColor}44`,
                    borderRadius: '8px', padding: '8px 10px',
                    fontSize: '11px', color: 'rgba(255,255,255,0.6)',
                    lineHeight: 1.5, boxShadow: '0 4px 16px rgba(0,0,0,0.5)',
                  }}>
                    <span style={{ color: badgeColor, fontWeight: '700', display: 'block', marginBottom: '2px' }}>
                      {note.label}
                    </span>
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

// ── 2. The Gap Rule: gap within < gap between ─────────────────────────────

function SettingsSection({ title, items, gapWithin, gapBetween, showBadge, badgeText, badgeColor, topGap }) {
  return (
    <div style={{ marginBottom: gapBetween }}>
      <p style={{
        fontSize: '10px', fontWeight: '700', letterSpacing: '0.1em',
        textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)',
        marginBottom: gapWithin * 0.8,
      }}>
        {title}
      </p>
      {items.map((item, i) => (
        <div key={item.label} style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '9px 12px',
          background: '#14141B',
          borderRadius: '6px',
          border: '1px solid #2A2A35',
          marginBottom: i < items.length - 1 ? gapWithin : 0,
        }}>
          <div>
            <p style={{ fontSize: '12px', fontWeight: '500', color: '#F0F0F5', marginBottom: '1px' }}>{item.label}</p>
            <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)' }}>{item.sub}</p>
          </div>
          <span style={{
            fontSize: '10px', fontWeight: '600', color: item.status === 'on' ? '#22C55E' : 'rgba(255,255,255,0.3)',
          }}>
            {item.status === 'on' ? 'On' : 'Off'}
          </span>
        </div>
      ))}
    </div>
  )
}

function GapRuleInsight() {
  const sections = [
    {
      title: 'Account',
      items: [
        { label: 'Username', sub: '@alexrivera', status: 'on' },
        { label: 'Email', sub: 'alex@work.com', status: 'on' },
        { label: 'Time Zone', sub: 'UTC−5, New York', status: 'on' },
      ],
    },
    {
      title: 'Notifications',
      items: [
        { label: 'Email alerts', sub: 'Sent to your inbox', status: 'on' },
        { label: 'Push notifications', sub: 'Browser & mobile', status: 'off' },
        { label: 'Weekly digest', sub: 'Every Monday', status: 'on' },
      ],
    },
    {
      title: 'Billing',
      items: [
        { label: 'Payment method', sub: 'Visa ending 4242', status: 'on' },
        { label: 'Billing email', sub: 'billing@work.com', status: 'on' },
        { label: 'Invoices', sub: 'Download as PDF', status: 'off' },
      ],
    },
  ]

  const panels = [
    {
      id: 'equal',
      badge: 'Equal gaps',
      badgeColor: '#EF4444',
      gapWithin: 14,
      gapBetween: 14,
      verdict: '✗ Which items belong together?',
      verdictBg: 'rgba(239,68,68,0.1)',
      verdictBorder: 'rgba(239,68,68,0.3)',
      verdictColor: '#EF4444',
      note: 'All 9 items are 14px apart. Account / Notifications / Billing look like one long undifferentiated list.',
    },
    {
      id: 'structured',
      badge: 'Structured gaps',
      badgeColor: '#22C55E',
      gapWithin: 5,
      gapBetween: 32,
      verdict: '✓ Sections are obvious at a glance',
      verdictBg: 'rgba(34,197,94,0.1)',
      verdictBorder: 'rgba(34,197,94,0.3)',
      verdictColor: '#22C55E',
      note: '5px within a section, 32px between sections. No dividers. No backgrounds. Space alone creates structure.',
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
          The gap between groups must always exceed the gap within
        </p>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          This is the single rule that underlies all proximity decisions.
          If the gap between items inside a group equals the gap between groups,{' '}
          <strong style={{ color: 'var(--text-primary)' }}>groups cease to exist</strong> — everything merges into one undifferentiated list.
          Space alone, without borders or color, is enough to communicate structure when the ratio is right.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px' }}>
        {panels.map(({ id, badge, badgeColor, gapWithin, gapBetween, verdict, verdictBg, verdictBorder, verdictColor, note }) => (
          <div key={id}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <span style={{
                fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em',
                padding: '3px 8px', borderRadius: '4px',
                background: `${badgeColor}18`, color: badgeColor, textTransform: 'uppercase',
              }}>{badge}</span>
              <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                {id === 'equal' ? 'within = between = 14px' : 'within = 5px, between = 32px'}
              </p>
            </div>

            <div style={{
              background: '#0A0A0F', border: '1px solid #2A2A35',
              borderRadius: '10px', padding: '16px',
            }}>
              {sections.map(({ title, items }) => (
                <SettingsSection
                  key={title} title={title} items={items}
                  gapWithin={gapWithin} gapBetween={gapBetween}
                />
              ))}
            </div>

            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '5px',
              marginTop: '10px', padding: '4px 10px', borderRadius: '20px',
              background: verdictBg, border: `1px solid ${verdictBorder}`,
            }}>
              <span style={{ fontSize: '11px', color: verdictColor, fontWeight: '600' }}>{verdict}</span>
            </div>
            <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '6px', lineHeight: 1.5, fontStyle: 'italic' }}>{note}</p>
          </div>
        ))}
      </div>

      {/* Ratio callout */}
      <div style={{
        marginTop: '28px', padding: '16px 20px',
        background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.18)',
        borderRadius: '10px', display: 'flex', gap: '32px', flexWrap: 'wrap',
      }}>
        {[
          { rule: 'Within-group gap', value: '4–8px', ok: true },
          { rule: 'Between-group gap', value: '24–40px', ok: true },
          { rule: 'Ratio', value: 'at least 4×', ok: true },
          { rule: 'Within = between', value: 'never', ok: false },
        ].map(row => (
          <div key={row.rule} style={{ minWidth: '120px' }}>
            <p style={{ fontSize: '10px', fontWeight: '700', color: row.ok ? '#22C55E' : '#EF4444', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '3px' }}>
              {row.ok ? '✓ ' : '✗ '}{row.rule}
            </p>
            <p style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)' }}>{row.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── 3. Label Ownership: label must be closer to its input than to anything else ──

function SpacerBar({ height, color, label }) {
  return (
    <div style={{
      height, display: 'flex', alignItems: 'center',
      padding: '0 8px', position: 'relative', margin: '0 20px',
    }}>
      <div style={{
        position: 'absolute', left: '8px', right: '8px', top: '50%',
        height: '1px', background: `${color}60`,
        borderTop: `1px dashed ${color}`,
      }} />
      <span style={{
        position: 'absolute', left: '50%', transform: 'translateX(-50%)',
        background: '#0A0A0F', padding: '1px 6px', borderRadius: '3px',
        fontSize: '9px', fontWeight: '800', color, letterSpacing: '0.04em',
        border: `1px solid ${color}40`,
        whiteSpace: 'nowrap',
      }}>
        {label}
      </span>
    </div>
  )
}

function AnnotatedField({ labelGap, inputGap, groupGap, showGroupGap, labelGapColor, inputGapColor, groupGapColor }) {
  return (
    <div>
      <div style={{
        fontSize: '11px', fontWeight: '600', color: '#F0F0F5',
        background: '#14141B', border: '1px solid #2A2A35',
        borderRadius: '5px', padding: '7px 10px',
      }}>
        Email Address
      </div>
      <SpacerBar height={labelGap} color={labelGapColor} label={`${labelGap}px`} />
      <div style={{
        background: '#0A0A0F', border: '1px solid #2A2A35',
        borderRadius: '6px', padding: '9px 12px',
      }}>
        <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '12px' }}>alex@work.com</span>
      </div>
      <SpacerBar height={inputGap} color={inputGapColor} label={`${inputGap}px`} />
      <div style={{
        fontSize: '10px', color: 'rgba(255,255,255,0.4)',
        background: '#14141B', border: '1px solid #2A2A35',
        borderRadius: '5px', padding: '5px 10px',
      }}>
        Work email preferred
      </div>
      {showGroupGap && (
        <SpacerBar height={groupGap} color={groupGapColor} label={`${groupGap}px`} />
      )}
    </div>
  )
}

function LabelOwnershipInsight() {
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
          A label must be closer to its own input than to anything else
        </p>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          When gaps are equal, the label is visually ambiguous — it could belong to either the field above or below.
          The eye resolves ambiguity by proximity:{' '}
          <strong style={{ color: 'var(--text-primary)' }}>whichever element the label is closest to is the one it owns</strong>.
          A 4px label-to-input gap and a 24px group-to-group gap make ownership impossible to misread.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
        {[
          {
            id: 'ambiguous',
            badge: 'Ambiguous ownership',
            badgeColor: '#EF4444',
            labelGap: 14, inputGap: 14, groupGap: 14,
            labelGapColor: '#EF4444', inputGapColor: '#EF4444', groupGapColor: '#EF4444',
            caption: 'All gaps 14px. The label is equidistant from the hint above AND the input below — ownership is genuinely unclear.',
            conclusion: '✗ Which element does the label belong to?',
            conclusionColor: '#EF4444',
          },
          {
            id: 'owned',
            badge: 'Clear ownership',
            badgeColor: '#22C55E',
            labelGap: 4, inputGap: 3, groupGap: 26,
            labelGapColor: '#22C55E', inputGapColor: '#22C55E', groupGapColor: '#6366F1',
            caption: 'Label-to-input: 4px (green). Between groups: 26px (indigo). The label is 6× closer to its input than to anything else.',
            conclusion: '✓ Label ownership is unambiguous',
            conclusionColor: '#22C55E',
          },
        ].map(({ id, badge, badgeColor, labelGap, inputGap, groupGap, labelGapColor, inputGapColor, groupGapColor, caption, conclusion, conclusionColor }) => (
          <div key={id}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <span style={{
                fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em',
                padding: '3px 8px', borderRadius: '4px',
                background: `${badgeColor}18`, color: badgeColor, textTransform: 'uppercase',
              }}>{badge}</span>
            </div>

            <div style={{
              background: '#0A0A0F', border: '1px solid #2A2A35',
              borderRadius: '10px', padding: '16px 8px',
            }}>
              <AnnotatedField
                labelGap={labelGap} inputGap={inputGap} groupGap={groupGap}
                showGroupGap={true}
                labelGapColor={labelGapColor} inputGapColor={inputGapColor} groupGapColor={groupGapColor}
              />
              <AnnotatedField
                labelGap={labelGap} inputGap={inputGap} groupGap={groupGap}
                showGroupGap={false}
                labelGapColor={labelGapColor} inputGapColor={inputGapColor} groupGapColor={groupGapColor}
              />
            </div>

            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '5px',
              marginTop: '10px', padding: '4px 10px', borderRadius: '20px',
              background: `${conclusionColor}12`, border: `1px solid ${conclusionColor}35`,
            }}>
              <span style={{ fontSize: '11px', color: conclusionColor, fontWeight: '600' }}>{conclusion}</span>
            </div>
            <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '7px', lineHeight: 1.6 }}>{caption}</p>
          </div>
        ))}
      </div>

      {/* Color key */}
      <div style={{
        marginTop: '24px', padding: '12px 16px',
        background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.18)',
        borderRadius: '8px', display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'center',
      }}>
        <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-primary)' }}>Reading the diagram:</span>
        {[
          { color: '#22C55E', text: 'Within-group gap (label → input, input → hint)' },
          { color: '#6366F1', text: 'Between-group gap (hint → next label)' },
          { color: '#EF4444', text: 'Equal gap — ambiguous grouping' },
        ].map(row => (
          <div key={row.text} style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
            <span style={{ width: '20px', height: '2px', background: row.color, display: 'inline-block', flexShrink: 0 }} />
            <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{row.text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── 4. Action Proximity: controls belong next to what they control ─────────

function TaskRow({ task, showInlineActions, done }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '10px',
      padding: '10px 14px',
      background: '#14141B', border: '1px solid #2A2A35', borderRadius: '8px',
    }}>
      <div style={{
        width: '14px', height: '14px', borderRadius: '3px', flexShrink: 0,
        border: done ? 'none' : '1.5px solid #3A3A45',
        background: done ? '#22C55E' : 'transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {done && <span style={{ fontSize: '8px', color: '#fff', fontWeight: '800' }}>✓</span>}
      </div>
      <p style={{
        fontSize: '12px', fontWeight: '500', flex: 1, lineHeight: 1.4,
        color: done ? 'rgba(255,255,255,0.3)' : '#F0F0F5',
        textDecoration: done ? 'line-through' : 'none',
      }}>
        {task}
      </p>
      {showInlineActions && (
        <div style={{ display: 'flex', gap: '4px', flexShrink: 0 }}>
          {['Edit', 'Delete'].map(action => (
            <button key={action} style={{
              padding: '3px 8px', borderRadius: '4px', border: '1px solid #2A2A35',
              background: 'transparent',
              color: action === 'Delete' ? '#EF4444' : 'rgba(255,255,255,0.4)',
              fontSize: '10px', fontWeight: '600', cursor: 'pointer',
            }}>
              {action}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function ActionProximityInsight() {
  const tasks = [
    { task: 'Redesign onboarding flow', done: false },
    { task: 'Update API documentation', done: true },
    { task: 'Fix auth bug on mobile', done: false },
    { task: 'Write Q1 release notes', done: false },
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
          Controls belong next to what they control
        </p>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          When an action is physically separated from the content it affects, users have to mentally map the two together.
          That mapping creates friction — and risk. Placing the{' '}
          <strong style={{ color: 'var(--text-primary)' }}>Edit and Delete buttons adjacent to each row</strong>{' '}
          makes the relationship unambiguous: this button acts on this item, not some other item.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px' }}>
        {/* Orphaned actions */}
        <div>
          <span style={{
            display: 'inline-block', marginBottom: '10px',
            fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em',
            padding: '3px 8px', borderRadius: '4px',
            background: 'rgba(239,68,68,0.1)', color: '#EF4444', textTransform: 'uppercase',
          }}>Orphaned actions</span>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '12px' }}>
            {tasks.map(({ task, done }) => (
              <TaskRow key={task} task={task} done={done} showInlineActions={false} />
            ))}
          </div>

          {/* Actions floating at the bottom, disconnected */}
          <div style={{
            padding: '12px 14px',
            background: '#14141B', border: '1px solid #2A2A35', borderRadius: '8px',
            display: 'flex', justifyContent: 'flex-end', gap: '6px',
          }}>
            <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.25)', flex: 1, alignSelf: 'center', fontStyle: 'italic' }}>
              Select a task to edit or delete
            </p>
            {['Edit task', 'Delete task'].map(action => (
              <button key={action} style={{
                padding: '6px 12px', borderRadius: '5px',
                border: '1px solid #2A2A35', background: 'transparent',
                color: action.includes('Delete') ? '#EF4444' : 'rgba(255,255,255,0.4)',
                fontSize: '11px', fontWeight: '600', cursor: 'pointer',
              }}>
                {action}
              </button>
            ))}
          </div>

          <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
            {[
              'Which task do the bottom buttons act on? Nothing makes it clear.',
              'Users must select a row, then travel to the bottom — two-step cognitive load.',
              'Dangerous: a misclick on Delete could affect the wrong item.',
            ].map((note, i) => (
              <div key={i} style={{ display: 'flex', gap: '7px' }}>
                <span style={{ color: '#EF4444', fontSize: '11px', flexShrink: 0, marginTop: '1px' }}>✗</span>
                <p style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Inline actions */}
        <div>
          <span style={{
            display: 'inline-block', marginBottom: '10px',
            fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em',
            padding: '3px 8px', borderRadius: '4px',
            background: 'rgba(34,197,94,0.1)', color: '#22C55E', textTransform: 'uppercase',
          }}>Inline actions</span>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '12px' }}>
            {tasks.map(({ task, done }) => (
              <TaskRow key={task} task={task} done={done} showInlineActions={true} />
            ))}
          </div>

          {/* Empty state where orphaned panel had floating actions */}
          <div style={{
            padding: '12px 14px',
            background: 'rgba(34,197,94,0.04)', border: '1px solid rgba(34,197,94,0.15)',
            borderRadius: '8px', textAlign: 'center',
          }}>
            <p style={{ fontSize: '11px', color: 'rgba(34,197,94,0.6)', fontStyle: 'italic' }}>
              No floating action bar needed — every row is self-contained
            </p>
          </div>

          <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
            {[
              'Edit and Delete sit directly on the item they modify — relationship is spatially obvious.',
              'No selection step needed — hover or focus on a row makes its controls accessible.',
              'Accidental delete is harder: you have to deliberately target that specific row.',
            ].map((note, i) => (
              <div key={i} style={{ display: 'flex', gap: '7px' }}>
                <span style={{ color: '#22C55E', fontSize: '11px', flexShrink: 0, marginTop: '1px' }}>✓</span>
                <p style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── 5. White Space as Structure: no borders needed ────────────────────────

function NavGroup({ title, items, useChrome, isLast }) {
  return (
    <div style={{ marginBottom: useChrome ? '8px' : '32px' }}>
      {useChrome ? (
        <div style={{
          background: '#1A1A24',
          border: '1px solid #2A2A35',
          borderRadius: '8px',
          overflow: 'hidden',
          marginBottom: isLast ? 0 : '8px',
        }}>
          <div style={{
            padding: '7px 12px',
            background: '#222230',
            borderBottom: '1px solid #2A2A35',
          }}>
            <p style={{ fontSize: '10px', fontWeight: '700', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              {title}
            </p>
          </div>
          {items.map(({ label, icon, active }) => (
            <div key={label} style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              padding: '8px 12px',
              background: active ? 'rgba(99,102,241,0.1)' : 'transparent',
              borderLeft: active ? '2px solid #6366F1' : '2px solid transparent',
            }}>
              <span style={{ fontSize: '13px' }}>{icon}</span>
              <span style={{ fontSize: '12px', fontWeight: active ? '600' : '400', color: active ? '#F0F0F5' : 'rgba(255,255,255,0.5)' }}>
                {label}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <p style={{ fontSize: '9px', fontWeight: '700', color: 'rgba(255,255,255,0.28)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '6px', paddingLeft: '10px' }}>
            {title}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {items.map(({ label, icon, active }) => (
              <div key={label} style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '7px 10px', borderRadius: '6px',
                background: active ? 'rgba(99,102,241,0.1)' : 'transparent',
                borderLeft: active ? '2px solid #6366F1' : '2px solid transparent',
              }}>
                <span style={{ fontSize: '13px' }}>{icon}</span>
                <span style={{ fontSize: '12px', fontWeight: active ? '600' : '400', color: active ? '#F0F0F5' : 'rgba(255,255,255,0.5)' }}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function WhiteSpaceStructureInsight() {
  const navGroups = [
    {
      title: 'Workspace',
      items: [
        { label: 'Dashboard', icon: '⊞', active: true },
        { label: 'Projects', icon: '◻', active: false },
        { label: 'Reports', icon: '≡', active: false },
      ],
    },
    {
      title: 'Account',
      items: [
        { label: 'Profile', icon: '○', active: false },
        { label: 'Notifications', icon: '◇', active: false },
        { label: 'Settings', icon: '⊙', active: false },
      ],
    },
    {
      title: 'Support',
      items: [
        { label: 'Documentation', icon: '▣', active: false },
        { label: 'Help center', icon: '?', active: false },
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
          White space is the grouping tool — boxes and borders are a crutch
        </p>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          Wrapping groups in boxes feels logical — it draws a boundary around related items.
          But it adds visual noise: borders, backgrounds, and dividers that the eye has to parse before reaching content.
          When spacing ratios are correct,{' '}
          <strong style={{ color: 'var(--text-primary)' }}>space alone communicates the same structure</strong> — quieter, and easier to scan.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px' }}>
        {[
          {
            useChrome: true,
            badge: 'Box-based grouping',
            badgeColor: '#F59E0B',
            verdict: '~ Works, but adds visual weight',
            verdictBg: 'rgba(245,158,11,0.1)',
            verdictBorder: 'rgba(245,158,11,0.3)',
            verdictColor: '#F59E0B',
            notes: [
              'Three nested boxes, each with a header background and border — 6 structural elements',
              'The eye processes borders first, then content — extra parsing step',
              'Adding a new section means adding another box with all its chrome',
            ],
          },
          {
            useChrome: false,
            badge: 'Space-based grouping',
            badgeColor: '#22C55E',
            verdict: '✓ Same structure, half the noise',
            verdictBg: 'rgba(34,197,94,0.1)',
            verdictBorder: 'rgba(34,197,94,0.3)',
            verdictColor: '#22C55E',
            notes: [
              'Three groups readable at a glance — no boxes, no borders, no backgrounds',
              'The eye goes straight to content; structure is implied, not drawn',
              'Adding a section is just adding items with the right spacing gap',
            ],
          },
        ].map(({ useChrome, badge, badgeColor, verdict, verdictBg, verdictBorder, verdictColor, notes }) => (
          <div key={String(useChrome)}>
            <span style={{
              display: 'inline-block', marginBottom: '10px',
              fontSize: '10px', fontWeight: '700', letterSpacing: '0.08em',
              padding: '3px 8px', borderRadius: '4px',
              background: `${badgeColor}18`, color: badgeColor, textTransform: 'uppercase',
            }}>{badge}</span>

            <div style={{
              background: '#0A0A0F', border: '1px solid #2A2A35',
              borderRadius: '10px', padding: '16px 12px',
            }}>
              {navGroups.map((group, i) => (
                <NavGroup
                  key={group.title}
                  {...group}
                  useChrome={useChrome}
                  isLast={i === navGroups.length - 1}
                />
              ))}
            </div>

            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '5px',
              marginTop: '10px', padding: '4px 10px', borderRadius: '20px',
              background: verdictBg, border: `1px solid ${verdictBorder}`,
            }}>
              <span style={{ fontSize: '11px', color: verdictColor, fontWeight: '600' }}>{verdict}</span>
            </div>
            <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
              {notes.map((note, i) => (
                <div key={i} style={{ display: 'flex', gap: '7px' }}>
                  <span style={{ color: badgeColor, fontSize: '11px', flexShrink: 0, marginTop: '1px' }}>
                    {useChrome ? '·' : '✓'}
                  </span>
                  <p style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{note}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Closing principle */}
      <div style={{
        marginTop: '28px', padding: '16px 20px',
        background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.18)',
        borderRadius: '10px',
      }}>
        <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '6px' }}>
          When to add visual chrome anyway
        </p>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          {[
            { text: 'Cards that will be dragged or reordered', ok: true },
            { text: 'Containers that scroll independently', ok: true },
            { text: 'Groups that can be collapsed', ok: true },
            { text: 'Replacing adequate spacing with boxes', ok: false },
            { text: 'Adding borders because items "feel unorganised"', ok: false },
          ].map((r, i) => (
            <span key={i} style={{ fontSize: '11px', color: r.ok ? '#22C55E' : '#EF4444' }}>
              {r.ok ? '✓' : '✗'} {r.text}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Export ────────────────────────────────────────────────────────────────

export default function Proximity() {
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
            <span className="gradient-text">Proximity</span> is how<br />
            groups form without words.
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto' }}>
            Things that are close together are perceived as related. No borders, no labels, no colors needed — space alone does the organizing.
          </p>
        </div>
      }
      insight={
        <>
          <ProximityComparison />
          <GapRuleInsight />
          <LabelOwnershipInsight />
          <ActionProximityInsight />
          <WhiteSpaceStructureInsight />
        </>
      }
    />
  )
}
