import { useState } from 'react'
import TogglePanel from '../shared/TogglePanel'

const RESULTS = [
  { title: 'UX Design Principles, Complete Guide 2026', url: 'uxdesign.cc/principles', desc: 'A comprehensive guide to the core principles of user experience design, including hierarchy, contrast, and more.', type: 'article' },
  { title: 'UI/UX Design Course | Coursera', url: 'coursera.org/ux-design', desc: 'Learn UX design from industry experts. Covers research, prototyping, and visual design principles.', type: 'course' },
  { title: 'What is UX Design?, Nielsen Norman Group', url: 'nngroup.com/ux-design', desc: 'The leading authority on UX explains the definition, process, and best practices for user experience design.', type: 'article' },
  { title: 'UX Design Tools, Figma, Adobe XD, Sketch', url: 'designtools.co/comparison', desc: 'Compare the top UX design tools used by professionals in 2026.', type: 'tools' },
  { title: 'Gestalt Principles in UX Design', url: 'medium.com/gestalt-ux', desc: 'How Gestalt psychology principles directly apply to modern interface design decisions.', type: 'article' },
]

export default function SearchFlow() {
  const [query, setQuery] = useState('')
  const [searched, setSearched] = useState(false)
  const [settings, setSettings] = useState({
    autocomplete: true,
    filterBar: true,
    resultCount: true,
    snippets: true,
  })

  const toggles = [
    { id: 'autocomplete', label: 'Autocomplete', description: 'Suggestions while typing', value: settings.autocomplete, onChange: v => setSettings(s => ({ ...s, autocomplete: v })) },
    { id: 'filterBar', label: 'Filter bar', description: 'Filter results by type', value: settings.filterBar, onChange: v => setSettings(s => ({ ...s, filterBar: v })) },
    { id: 'resultCount', label: 'Result count', description: 'Show number of results', value: settings.resultCount, onChange: v => setSettings(s => ({ ...s, resultCount: v })) },
    { id: 'snippets', label: 'Snippets', description: 'Show description under results', value: settings.snippets, onChange: v => setSettings(s => ({ ...s, snippets: v })) },
  ]

  const handleSearch = () => {
    if (query.trim()) setSearched(true)
  }

  return (
    <div style={{ padding: '48px 36px', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ marginBottom: '36px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '900', color: 'var(--text-primary)', marginBottom: '6px' }}>Search → Result → Action</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Type a query and explore how UX patterns affect the search experience.</p>
      </div>

      <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
        <div style={{ flex: 1, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', padding: '36px' }}>
          {/* Search bar */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
            <div style={{ flex: 1, position: 'relative' }}>
              <input
                placeholder="Search UX principles..."
                value={query}
                onChange={e => { setQuery(e.target.value); setSearched(false) }}
                onKeyDown={e => e.key === 'Enter' && handleSearch()}
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--border)',
                  borderRadius: '10px',
                  color: 'var(--text-primary)',
                  fontSize: '15px',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
                onFocus={e => e.target.style.borderColor = 'var(--accent-start)'}
                onBlur={e => e.target.style.borderColor = 'var(--border)'}
              />
              {settings.autocomplete && query && !searched && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0, right: 0,
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: '10px',
                  marginTop: '4px',
                  overflow: 'hidden',
                  zIndex: 10,
                }}>
                  {['ux design principles', 'ux hierarchy', 'ux color theory'].filter(s => s.includes(query.toLowerCase())).map(s => (
                    <div key={s} onClick={() => { setQuery(s); setSearched(true) }} style={{ padding: '10px 14px', cursor: 'pointer', fontSize: '14px', color: 'var(--text-secondary)', borderBottom: '1px solid var(--border)' }}
                      onMouseEnter={e => e.target.style.background = 'var(--bg-card-hover)'}
                      onMouseLeave={e => e.target.style.background = 'transparent'}>
                      🔍 {s}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <button onClick={handleSearch} style={{ padding: '12px 20px', background: 'linear-gradient(135deg, var(--accent-start), var(--accent-end))', border: 'none', borderRadius: '10px', color: 'white', fontWeight: '700', cursor: 'pointer', fontSize: '14px' }}>
              Search
            </button>
          </div>

          {searched && (
            <>
              {settings.resultCount && (
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                  About {RESULTS.length} results for "<strong style={{ color: 'var(--text-primary)' }}>{query}</strong>"
                </p>
              )}

              {settings.filterBar && (
                <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
                  {['All', 'Articles', 'Courses', 'Tools'].map(f => (
                    <button key={f} style={{ padding: '5px 12px', background: f === 'All' ? 'rgba(99,102,241,0.15)' : 'var(--bg-primary)', border: `1px solid ${f === 'All' ? 'var(--accent-start)' : 'var(--border)'}`, borderRadius: '20px', color: f === 'All' ? 'var(--accent-start)' : 'var(--text-secondary)', fontSize: '13px', cursor: 'pointer' }}>
                      {f}
                    </button>
                  ))}
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {RESULTS.map((r, i) => (
                  <div key={i} style={{ padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                    <p style={{ fontSize: '11px', color: 'var(--success)', marginBottom: '2px' }}>{r.url}</p>
                    <p style={{ fontSize: '16px', fontWeight: '600', color: '#4285f4', cursor: 'pointer', marginBottom: '4px' }}
                      onMouseEnter={e => e.target.style.textDecoration = 'underline'}
                      onMouseLeave={e => e.target.style.textDecoration = 'none'}>
                      {r.title}
                    </p>
                    {settings.snippets && <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{r.desc}</p>}
                  </div>
                ))}
              </div>
            </>
          )}

          {!searched && (
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)', fontSize: '14px' }}>
              Type something and press Search or Enter
            </div>
          )}
        </div>

        <TogglePanel toggles={toggles} title="Search Patterns" />
      </div>
    </div>
  )
}
