import AnnotationOverlay from '../shared/AnnotationOverlay'
import GoodBadToggle from '../shared/GoodBadToggle'
import PrincipleTag from '../shared/PrincipleTag'

const annotations = [
  { id: 'album', x: 3, y: 5, width: 55, height: 55, title: 'Album Art Dominance', description: 'The album art fills nearly the entire screen when playing. Color Theory and visual hierarchy in action, the art sets the mood.' },
  { id: 'controls', x: 3, y: 65, width: 94, height: 28, title: 'Minimal Controls', description: 'Only 5 essential controls at the bottom. Every non-essential element is hidden. Repetition and alignment make these instinctive.' },
  { id: 'progress', x: 3, y: 55, width: 94, height: 8, title: 'Progress Bar', description: 'Thin but visible progress indicator. Real-time visual feedback as music plays, users always know where they are in the song.' },
]

function SpotifyPlayerMock() {
  return (
    <div style={{
      background: 'linear-gradient(180deg, #1e3a5f 0%, #121212 100%)',
      borderRadius: 'var(--radius-lg)',
      padding: '32px 24px',
      minHeight: '360px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    }}>
      {/* Album art */}
      <div style={{
        width: '200px', height: '200px',
        borderRadius: '8px',
        background: 'linear-gradient(135deg, #1e3a5f, #4a90d9)',
        marginBottom: '24px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '48px',
      }}>
        🎵
      </div>

      {/* Song info */}
      <div style={{ textAlign: 'center', marginBottom: '20px', width: '100%' }}>
        <p style={{ fontSize: '18px', fontWeight: '700', color: 'white', marginBottom: '4px' }}>Midnight City</p>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}>M83</p>
      </div>

      {/* Progress */}
      <div style={{ width: '100%', marginBottom: '20px' }}>
        <div style={{ height: '4px', background: 'rgba(255,255,255,0.2)', borderRadius: '2px', overflow: 'hidden' }}>
          <div style={{ height: '100%', width: '38%', background: '#1db954', borderRadius: '2px' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
          <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>1:32</span>
          <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>4:03</span>
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
        {['⇄', '⏮', '⏸', '⏭', '↻'].map((ctrl, i) => (
          <button key={i} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            fontSize: i === 2 ? '36px' : '20px',
            color: i === 2 ? 'white' : 'rgba(255,255,255,0.6)',
          }}>
            {ctrl}
          </button>
        ))}
      </div>
    </div>
  )
}

function BadSpotifyMock() {
  return (
    <div style={{ background: '#121212', borderRadius: '8px', padding: '28px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr', gap: '14px', alignItems: 'center', marginBottom: '16px' }}>
        <div style={{ width: '60px', height: '60px', background: '#333', borderRadius: '4px' }} />
        <div>
          <p style={{ fontSize: '12px', color: '#fff', marginBottom: '2px' }}>Song Name</p>
          <p style={{ fontSize: '11px', color: '#aaa' }}>Artist</p>
        </div>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '8px' }}>
        {['⏮', '▶', '⏭', '⇄', '↻', '❤', '⋮', '📤', '📋', '📻'].map((c, i) => (
          <button key={i} style={{ background: '#333', border: 'none', color: 'white', padding: '4px 6px', fontSize: '12px', cursor: 'pointer', borderRadius: '4px' }}>{c}</button>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '4px' }}>
        <input type="range" style={{ flex: 1 }} />
        <input type="range" style={{ width: '60px' }} />
      </div>
      <p style={{ fontSize: '10px', color: '#666', marginTop: '8px' }}>Volume | Bass | Treble | Crossfade | Equalizer | Gapless | Shuffle Type | Repeat Mode | Queue | Friends Activity</p>
    </div>
  )
}

export default function Spotify() {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '60px 36px 100px' }}>
      <div style={{ textAlign: 'center', marginBottom: '64px' }}>
        <p style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '0.1em', color: 'var(--accent-start)', textTransform: 'uppercase', marginBottom: '12px' }}>Case Study</p>
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: '900', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '16px' }}>Spotify</h1>
        <p style={{ fontSize: '20px', color: 'var(--text-secondary)', maxWidth: '560px', margin: '0 auto', lineHeight: 1.5 }}>
          "Music first. Everything else second."
        </p>
      </div>

      <div style={{ marginBottom: '64px' }}>
        <AnnotationOverlay annotations={annotations}>
          <SpotifyPlayerMock />
        </AnnotationOverlay>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '8px', textAlign: 'center' }}>
          Hover over the glowing dots to reveal UX annotations
        </p>
      </div>

      <div style={{ marginBottom: '64px' }}>
        <p style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.12em', color: 'var(--accent-start)', textTransform: 'uppercase', marginBottom: '16px' }}>What If Bad</p>
        <GoodBadToggle
          bad={<div style={{ padding: '28px' }}><BadSpotifyMock /></div>}
          good={<div style={{ padding: '28px' }}><SpotifyPlayerMock /></div>}
          badLabel="Feature Overload"
          goodLabel="Focused Player"
        />
      </div>

      <div>
        <p style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.12em', color: 'var(--accent-start)', textTransform: 'uppercase', marginBottom: '12px' }}>Principles at work</p>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {['hierarchy', 'whitespace', 'color', 'feedback'].map(p => <PrincipleTag key={p} principle={p} />)}
        </div>
      </div>
    </div>
  )
}
