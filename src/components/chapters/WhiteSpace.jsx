import { useState } from 'react'
import ChapterLayout from '../shared/ChapterLayout'
import GoodBadToggle from '../shared/GoodBadToggle'
import InteractiveSlider from '../shared/InteractiveSlider'
import AnnotationOverlay from '../shared/AnnotationOverlay'
import SpotlightCard from '../shared/SpotlightCard'

function lerp(a, b, t) {
  return a + (b - a) * t
}

function WhiteSpacePlayground() {
  const [density, setDensity] = useState(55)
  const t = density / 100

  const padding = Math.round(lerp(4, 80, t))
  const lineHeight = lerp(1.1, 2.5, t).toFixed(2)
  const gap = Math.round(lerp(4, 60, t))
  const bodyFontSize = Math.round(lerp(12, 18, t))

  const label = density < 30
    ? 'Too cramped — hard to breathe'
    : density > 75
    ? 'Too airy — feels disconnected'
    : 'Just right — comfortable to read'

  const labelColor = density < 30 || density > 75 ? 'var(--warning)' : 'var(--success)'

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
    }}>
      <div style={{ padding: '24px', borderBottom: '1px solid var(--border)' }}>
        <InteractiveSlider
          label="White space density"
          min={0}
          max={100}
          value={density}
          onChange={setDensity}
          sweetSpotMin={40}
          sweetSpotMax={70}
          unit="%"
        />
        <p style={{ fontSize: '12px', color: labelColor, fontWeight: '600', marginTop: '-8px' }}>
          {label}
        </p>
      </div>

      <div style={{
        padding: `${padding}px`,
        transition: 'padding 0.15s ease',
        background: 'rgba(255,255,255,0.02)',
      }}>
        <h2 style={{
          fontSize: `${Math.round(lerp(18, 32, t))}px`,
          fontWeight: '700',
          color: 'var(--text-primary)',
          marginBottom: `${gap * 0.5}px`,
          lineHeight,
          letterSpacing: '-0.02em',
        }}>
          The Power of Rest
        </h2>

        <div style={{
          width: '100%',
          height: `${Math.round(lerp(60, 180, t))}px`,
          background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.15))',
          borderRadius: '8px',
          marginBottom: `${gap}px`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--text-secondary)',
          fontSize: '12px',
        }}>
          [Image]
        </div>

        <p style={{
          fontSize: `${bodyFontSize}px`,
          color: 'var(--text-secondary)',
          lineHeight,
          marginBottom: `${gap}px`,
        }}>
          White space isn't wasted space — it's the breathing room that makes content readable and interfaces feel premium.
        </p>
        <p style={{
          fontSize: `${bodyFontSize}px`,
          color: 'var(--text-secondary)',
          lineHeight,
          marginBottom: `${gap}px`,
        }}>
          Every great design uses negative space intentionally. The gaps between elements are just as important as the elements themselves.
        </p>

        <button style={{
          padding: `${Math.round(lerp(6, 16, t))}px ${Math.round(lerp(12, 28, t))}px`,
          background: 'linear-gradient(135deg, var(--accent-start), var(--accent-end))',
          border: 'none',
          borderRadius: '8px',
          color: 'white',
          fontWeight: '700',
          fontSize: `${bodyFontSize}px`,
          cursor: 'pointer',
          transition: 'all 0.15s ease',
        }}>
          Read More
        </button>
      </div>
    </div>
  )
}

function DenseNewsSite() {
  return (
    <div style={{
      background: '#f5f5f5',
      borderRadius: '8px',
      overflow: 'hidden',
      fontSize: '11px',
    }}>
      {/* Banner */}
      <div style={{ background: '#cc0000', color: 'white', padding: '3px 8px', fontSize: '10px', fontWeight: '700' }}>
        BREAKING NEWS • MARKETS DOWN 2.3% • WEATHER: 72°F • STOCKS LIVE
      </div>
      {/* Nav */}
      <div style={{ background: '#1a1a2e', padding: '4px 8px', display: 'flex', gap: '8px' }}>
        {['Home','World','Tech','Sports','Finance','Health','Opinion','Video'].map(n => (
          <span key={n} style={{ color: 'white', cursor: 'pointer', fontSize: '10px', whiteSpace: 'nowrap' }}>{n}</span>
        ))}
      </div>
      {/* Grid content */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '2px', padding: '2px', background: '#ddd' }}>
        {[
          'Global Markets React to Fed Decision',
          'Tech Giants Report Q4 Earnings',
          'Climate Summit Reaches Agreement',
          'New Study Links Sleep to Productivity',
          'Sports: Championship Finals Tonight',
          'Travel: Best Winter Destinations 2026',
        ].map((title, i) => (
          <div key={i} style={{ background: 'white', padding: '6px' }}>
            <div style={{ background: '#ccc', height: '50px', marginBottom: '4px', borderRadius: '2px' }} />
            <p style={{ fontSize: '10px', fontWeight: '600', color: '#111', lineHeight: 1.2 }}>{title}</p>
            <p style={{ fontSize: '9px', color: '#666', marginTop: '2px' }}>5 min read • Today</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function CleanEditorial() {
  return (
    <div style={{
      background: '#fafafa',
      borderRadius: '8px',
      padding: '40px 48px',
    }}>
      <p style={{ fontSize: '11px', fontWeight: '700', color: '#6366f1', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px' }}>
        Feature Story
      </p>
      <h2 style={{ fontSize: '28px', fontWeight: '800', color: '#111', lineHeight: 1.2, marginBottom: '20px', letterSpacing: '-0.02em' }}>
        Global Markets React to Fed Decision
      </h2>
      <p style={{ fontSize: '16px', color: '#555', lineHeight: 1.8, marginBottom: '32px', maxWidth: '520px' }}>
        After months of speculation, the Federal Reserve announced its long-anticipated decision, sending markets into a period of measured optimism.
      </p>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        paddingTop: '24px',
        borderTop: '1px solid #e5e5e5',
      }}>
        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }} />
        <div>
          <p style={{ fontSize: '13px', fontWeight: '600', color: '#111' }}>Sarah Chen</p>
          <p style={{ fontSize: '11px', color: '#888' }}>Finance Editor · 5 min read</p>
        </div>
      </div>
    </div>
  )
}

const googleAnnotations = [
  {
    id: 'searchbar',
    x: 20, y: 42, width: 60, height: 15,
    title: 'Search Bar Isolation',
    description: 'The search bar is isolated in the center with nothing competing for attention. White space makes it the obvious focal point.'
  },
  {
    id: 'emptyspace',
    x: 2, y: 10, width: 96, height: 30,
    title: 'Strategic Empty Space',
    description: 'Half the page is deliberately empty. This isn\'t wasted space — it signals confidence and focuses the user\'s task.'
  },
  {
    id: 'chrome',
    x: 2, y: 85, width: 96, height: 10,
    title: 'Minimal Chrome',
    description: 'Footer links are the only other elements. No sidebars, no banners. Maximum white space, minimum distraction.'
  }
]

function GoogleMock() {
  return (
    <div style={{
      background: 'white',
      borderRadius: 'var(--radius-lg)',
      minHeight: '280px',
      padding: '40px 24px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
    }}>
      {/* Google logo */}
      <div style={{ marginBottom: '28px' }}>
        <span style={{ fontSize: '42px', fontWeight: '700' }}>
          <span style={{ color: '#4285f4' }}>G</span>
          <span style={{ color: '#ea4335' }}>o</span>
          <span style={{ color: '#fbbc05' }}>o</span>
          <span style={{ color: '#4285f4' }}>g</span>
          <span style={{ color: '#34a853' }}>l</span>
          <span style={{ color: '#ea4335' }}>e</span>
        </span>
      </div>

      {/* Search bar */}
      <div style={{
        width: '480px',
        maxWidth: '100%',
        border: '1px solid #dfe1e5',
        borderRadius: '24px',
        padding: '12px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '24px',
        boxShadow: '0 1px 6px rgba(32,33,36,0.1)',
      }}>
        <span style={{ color: '#9aa0a6', fontSize: '18px' }}>🔍</span>
        <span style={{ flex: 1, color: '#9aa0a6', fontSize: '14px' }}>Search Google or type a URL</span>
        <span style={{ color: '#4285f4', fontSize: '14px' }}>🎤</span>
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: '12px' }}>
        {['Google Search', "I'm Feeling Lucky"].map(btn => (
          <button key={btn} style={{
            padding: '9px 18px',
            background: '#f8f9fa',
            border: '1px solid #f8f9fa',
            borderRadius: '4px',
            fontSize: '14px',
            color: '#3c4043',
            cursor: 'pointer',
          }}>
            {btn}
          </button>
        ))}
      </div>

      {/* Footer */}
      <div style={{
        position: 'absolute',
        bottom: '16px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '20px',
      }}>
        {['About', 'Advertising', 'Business', 'Privacy', 'Terms'].map(l => (
          <span key={l} style={{ fontSize: '12px', color: '#70757a', cursor: 'pointer' }}>{l}</span>
        ))}
      </div>
    </div>
  )
}

export default function WhiteSpace() {
  return (
    <ChapterLayout
      hero={
        <div style={{ textAlign: 'center', padding: '24px 0' }}>
          <h1 style={{
            fontSize: 'clamp(32px, 5vw, 56px)',
            fontWeight: '900',
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            marginBottom: '16px',
          }}>
            White space is not empty space —<br />
            it's <span className="gradient-text">breathing room.</span>
          </h1>
          <p style={{ fontSize: '18px', color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto' }}>
            The space between elements is just as important as the elements themselves.
          </p>
        </div>
      }
      playground={<WhiteSpacePlayground />}
      goodBad={
        <GoodBadToggle
          bad={<div style={{ padding: '16px' }}><DenseNewsSite /></div>}
          good={<div style={{ padding: '16px' }}><CleanEditorial /></div>}
          badLabel="Dense & Cramped"
          goodLabel="Clean & Editorial"
        />
      }
      spotlight={
        <SpotlightCard
          appName="Google Search"
          tagline="The most visited page on Earth is mostly empty — and that's the genius."
          principleTags={['whitespace', 'hierarchy', 'contrast']}
        >
          <AnnotationOverlay annotations={googleAnnotations}>
            <GoogleMock />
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
            "When in doubt, add more space."
          </p>
        </div>
      }
    />
  )
}
