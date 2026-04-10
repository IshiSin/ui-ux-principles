import { useState } from 'react'
import AnnotationOverlay from '../shared/AnnotationOverlay'
import GoodBadToggle from '../shared/GoodBadToggle'
import PrincipleTag from '../shared/PrincipleTag'

const homepageAnnotations = [
  { id: 'searchbar', x: 15, y: 42, width: 70, height: 18, title: 'Search Bar Isolation', description: 'The single search bar sits alone in the center. White space forces focus — nothing competes.' },
  { id: 'emptyspace', x: 3, y: 8, width: 94, height: 32, title: 'Strategic Empty Space', description: 'Half the page is intentionally empty. This is not wasted — it\'s confidence. Google is so powerful, they need only a box.' },
  { id: 'luckybtn', x: 38, y: 68, width: 24, height: 12, title: '"I\'m Feeling Lucky"', description: 'A secondary action with less emphasis. Same size as the primary button, but named playfully — users learn its secondary nature through usage.' },
]

const resultsAnnotations = [
  { id: 'bluelinks', x: 2, y: 8, width: 70, height: 15, title: 'Blue Links', description: '#4285F4 blue links are a UX convention so strong that changing them confuses users. Google kept them for 25 years.' },
  { id: 'greenurl', x: 2, y: 24, width: 60, height: 10, title: 'Green URL', description: 'The URL is displayed in green, clearly different from the clickable blue title. Users know exactly what they\'re clicking on.' },
  { id: 'snippet', x: 2, y: 34, width: 75, height: 20, title: 'Snippet Text', description: 'Gray body text with keyword highlighting. Users scan snippets to verify relevance before clicking — this reduces bounces.' },
  { id: 'paa', x: 2, y: 65, width: 80, height: 30, title: '"People Also Ask"', description: 'A secondary hierarchy of related questions. Google uses this to capture users who didn\'t find exactly what they needed in results.' },
]

function GoogleHomepage() {
  return (
    <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '48px 24px', minHeight: '320px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      <div style={{ marginBottom: '32px' }}>
        <span style={{ fontSize: '52px', fontWeight: '700', fontFamily: 'Product Sans, Arial, sans-serif' }}>
          <span style={{ color: '#4285f4' }}>G</span>
          <span style={{ color: '#ea4335' }}>o</span>
          <span style={{ color: '#fbbc05' }}>o</span>
          <span style={{ color: '#4285f4' }}>g</span>
          <span style={{ color: '#34a853' }}>l</span>
          <span style={{ color: '#ea4335' }}>e</span>
        </span>
      </div>

      <div style={{ width: '560px', maxWidth: '100%', border: '1px solid #dfe1e5', borderRadius: '24px', padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px', boxShadow: '0 1px 6px rgba(32,33,36,0.1)' }}>
        <span style={{ color: '#9aa0a6', fontSize: '20px' }}>🔍</span>
        <span style={{ flex: 1, color: '#9aa0a6', fontSize: '16px', fontFamily: 'Arial, sans-serif' }}>Search Google or type a URL</span>
        <span style={{ color: '#4285f4', fontSize: '20px' }}>🎤</span>
        <span style={{ color: '#34a853', fontSize: '20px' }}>📷</span>
      </div>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
        {['Google Search', "I'm Feeling Lucky"].map(btn => (
          <button key={btn} style={{ padding: '10px 20px', background: '#f8f9fa', border: '1px solid #f8f9fa', borderRadius: '4px', fontSize: '14px', color: '#3c4043', cursor: 'pointer', fontFamily: 'Arial' }}>
            {btn}
          </button>
        ))}
      </div>

      <div style={{ position: 'absolute', bottom: '16px', display: 'flex', gap: '24px' }}>
        {['About', 'Advertising', 'Business', 'Privacy', 'Terms'].map(l => (
          <span key={l} style={{ fontSize: '13px', color: '#70757a', cursor: 'pointer', fontFamily: 'Arial' }}>{l}</span>
        ))}
      </div>
    </div>
  )
}

function GoogleResults() {
  const results = [
    { title: 'UX Design Principles — A Complete Guide', url: 'uxdesign.cc › principles › complete-guide', snippet: 'Explore the fundamental principles of UX design, including visual hierarchy, contrast, alignment, and proximity. Used by 10M+ designers.' },
    { title: 'What is UX Design? — Nielsen Norman Group', url: 'nngroup.com › articles › ux-design', snippet: 'User experience design encompasses all aspects of the end-user\'s interaction with the company, its services, and its products.' },
    { title: 'UX Design Course | Google Career Certificates', url: 'grow.google › certificates › ux-design', snippet: 'Get professional training in UX design and earn a credential from Google. No degree or experience required.' },
    { title: 'UI/UX Design: The Complete Guide 2026', url: 'interaction-design.org › courses › ui-ux', snippet: 'Master the full UX design process from user research and wireframing to prototyping and visual design.' },
  ]

  const paa = ['What are the 5 principles of UX design?', 'How do I learn UX design for free?', 'What tools do UX designers use?']

  return (
    <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: '24px 32px', minHeight: '320px' }}>
      {/* Search bar */}
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid #e5e5e5' }}>
        <span style={{ color: '#4285f4', fontSize: '24px', fontWeight: '700', fontFamily: 'Product Sans, Arial' }}>G</span>
        <div style={{ flex: 1, border: '1px solid #dfe1e5', borderRadius: '24px', padding: '8px 16px', display: 'flex', gap: '8px', alignItems: 'center', maxWidth: '600px' }}>
          <span style={{ color: '#3c4043', fontSize: '14px', fontFamily: 'Arial' }}>ux design</span>
          <span style={{ flex: 1 }} />
          <span style={{ color: '#9aa0a6', fontSize: '14px' }}>🔍</span>
        </div>
      </div>

      {/* Results */}
      <div style={{ maxWidth: '600px' }}>
        <p style={{ fontSize: '13px', color: '#70757a', marginBottom: '16px', fontFamily: 'Arial' }}>About 4,890,000,000 results (0.48 seconds)</p>

        {results.map((r, i) => (
          <div key={i} style={{ marginBottom: '20px' }}>
            <p style={{ fontSize: '12px', color: '#4d5156', fontFamily: 'Arial', marginBottom: '2px' }}>
              <span style={{ fontSize: '14px' }}>🌐</span> {r.url}
            </p>
            <p style={{ fontSize: '18px', color: '#1a0dab', fontFamily: 'Arial', cursor: 'pointer', marginBottom: '4px', lineHeight: 1.3 }}
              onMouseEnter={e => e.target.style.textDecoration = 'underline'}
              onMouseLeave={e => e.target.style.textDecoration = 'none'}>
              {r.title}
            </p>
            <p style={{ fontSize: '14px', color: '#4d5156', fontFamily: 'Arial', lineHeight: 1.6 }}>{r.snippet}</p>
          </div>
        ))}

        {/* PAA */}
        <div style={{ border: '1px solid #e5e5e5', borderRadius: '8px', overflow: 'hidden', marginTop: '8px' }}>
          <p style={{ fontSize: '15px', fontWeight: '600', color: '#202124', padding: '12px 16px', borderBottom: '1px solid #e5e5e5', fontFamily: 'Arial' }}>People also ask</p>
          {paa.map((q, i) => (
            <div key={i} style={{ padding: '12px 16px', borderBottom: i < paa.length - 1 ? '1px solid #e5e5e5' : 'none', cursor: 'pointer', display: 'flex', justifyContent: 'space-between' }}
              onMouseEnter={e => e.currentTarget.style.background = '#f8f9fa'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
              <span style={{ fontSize: '14px', color: '#202124', fontFamily: 'Arial' }}>{q}</span>
              <span style={{ color: '#70757a' }}>▾</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function BadHomepage() {
  return (
    <div style={{ background: '#f0f0f0', borderRadius: '8px', overflow: 'hidden' }}>
      <div style={{ background: '#cc0000', padding: '8px 16px', fontSize: '12px', color: 'white', fontWeight: '700' }}>
        🔥 BREAKING: Market drops 3% • Weather Alert • Trending: #AI2026 • Login | Sign Up | Help
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '2px', background: '#ddd', padding: '2px' }}>
        <div style={{ gridColumn: '1 / -1', background: '#1a1a2e', padding: '6px 12px', display: 'flex', gap: '16px' }}>
          {['Top Stories', 'Sports', 'Finance', 'Entertainment', 'Tech', 'Health', 'Travel', 'Politics'].map(n => <span key={n} style={{ color: 'white', fontSize: '11px', cursor: 'pointer', whiteSpace: 'nowrap' }}>{n}</span>)}
        </div>
        <div style={{ background: 'white', padding: '8px' }}>
          <p style={{ fontSize: '11px', fontWeight: '700', marginBottom: '4px' }}>Search</p>
          <input placeholder="Search..." style={{ width: '100%', padding: '4px 6px', border: '1px solid #ccc', fontSize: '11px', boxSizing: 'border-box' }} />
        </div>
        {['Stock ticker: GOOG 2847.50 ▲', 'Weather: 72°F Partly Cloudy', 'Trending: UX Design, AI, React'].map(item => (
          <div key={item} style={{ background: 'white', padding: '8px', fontSize: '10px', color: '#333' }}>{item}</div>
        ))}
        {[1,2,3,4,5,6].map(i => <div key={i} style={{ background: 'white', padding: '8px' }}><div style={{ height: '50px', background: '#eee', marginBottom: '4px', borderRadius: '2px' }} /><p style={{ fontSize: '10px', color: '#333' }}>News story {i}</p></div>)}
      </div>
    </div>
  )
}

const tabs = ['Homepage', 'Results']

export default function GoogleSearch() {
  const [activeTab, setActiveTab] = useState('Homepage')

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '48px 32px 80px' }}>
      {/* Hero */}
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <p style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '0.1em', color: 'var(--accent-start)', textTransform: 'uppercase', marginBottom: '12px' }}>Case Study</p>
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: '900', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '16px' }}>
          Google Search
        </h1>
        <p style={{ fontSize: '20px', color: 'var(--text-secondary)', maxWidth: '560px', margin: '0 auto', lineHeight: 1.5 }}>
          "The most-used interface on Earth is almost entirely empty."
        </p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '4px', marginBottom: '24px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '4px', width: 'fit-content' }}>
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: '8px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: '600', background: activeTab === tab ? 'linear-gradient(135deg, var(--accent-start), var(--accent-end))' : 'transparent', color: activeTab === tab ? 'white' : 'var(--text-secondary)', transition: 'all 0.2s' }}>
            {tab}
          </button>
        ))}
      </div>

      {/* Annotated mock */}
      <div style={{ marginBottom: '48px' }}>
        <AnnotationOverlay annotations={activeTab === 'Homepage' ? homepageAnnotations : resultsAnnotations}>
          {activeTab === 'Homepage' ? <GoogleHomepage /> : <GoogleResults />}
        </AnnotationOverlay>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '8px', textAlign: 'center' }}>
          Hover over the glowing dots to reveal UX annotations
        </p>
      </div>

      {/* Good vs Bad */}
      <div style={{ marginBottom: '48px' }}>
        <p style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.12em', color: 'var(--accent-start)', textTransform: 'uppercase', marginBottom: '16px' }}>What If Bad</p>
        <GoodBadToggle
          bad={<div style={{ padding: '16px' }}><BadHomepage /></div>}
          good={<div style={{ padding: '16px' }}><GoogleHomepage /></div>}
          badLabel="If Google Were Busy"
          goodLabel="Actual Google"
        />
      </div>

      {/* Principle tags */}
      <div>
        <p style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.12em', color: 'var(--accent-start)', textTransform: 'uppercase', marginBottom: '12px' }}>Principles at work</p>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {['hierarchy', 'whitespace', 'contrast', 'feedback'].map(p => <PrincipleTag key={p} principle={p} />)}
        </div>
      </div>
    </div>
  )
}
