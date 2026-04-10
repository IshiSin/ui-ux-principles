import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ChapterLayout from '../shared/ChapterLayout'
import GoodBadToggle from '../shared/GoodBadToggle'
import AnnotationOverlay from '../shared/AnnotationOverlay'
import SpotlightCard from '../shared/SpotlightCard'

function FeedbackPlayground() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [liked, setLiked] = useState(false)
  const [progress, setProgress] = useState(0)

  const handleSubmit = () => {
    setLoading(true)
    setSuccess(false)
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
      setTimeout(() => setSuccess(false), 2500)
    }, 1500)
  }

  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '32px' }}>
      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
        Every action should have a visible reaction. Try these interactive feedback patterns:
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Submit button with loading */}
        <div style={{ padding: '20px', background: 'var(--bg-primary)', borderRadius: '12px' }}>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '12px', fontWeight: '600' }}>LOADING STATE</p>
          <motion.button
            onClick={handleSubmit}
            whileHover={{ scale: loading ? 1 : 1.02 }}
            whileTap={{ scale: loading ? 1 : 0.98 }}
            disabled={loading}
            style={{
              padding: '11px 22px',
              background: success
                ? 'var(--success)'
                : loading
                ? 'rgba(99,102,241,0.5)'
                : 'linear-gradient(135deg, var(--accent-start), var(--accent-end))',
              border: 'none',
              borderRadius: '8px',
              color: 'white',
              fontWeight: '700',
              fontSize: '14px',
              cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'background 0.3s ease',
            }}
          >
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.span key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <span style={{ display: 'inline-block', animation: 'spin 0.8s linear infinite' }}>⟳</span> Saving...
                </motion.span>
              ) : success ? (
                <motion.span key="success" initial={{ scale: 0.8 }} animate={{ scale: 1 }}>✓ Saved!</motion.span>
              ) : (
                <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Save Changes</motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Like button */}
        <div style={{ padding: '20px', background: 'var(--bg-primary)', borderRadius: '12px' }}>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '12px', fontWeight: '600' }}>TOGGLE FEEDBACK</p>
          <motion.button
            onClick={() => setLiked(!liked)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            style={{
              padding: '10px 18px',
              background: liked ? 'rgba(239,68,68,0.15)' : 'var(--bg-card)',
              border: `1px solid ${liked ? 'var(--error)' : 'var(--border)'}`,
              borderRadius: '8px',
              color: liked ? 'var(--error)' : 'var(--text-secondary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '14px',
              fontWeight: '600',
              transition: 'all 0.2s ease',
            }}
          >
            <motion.span
              animate={{ scale: liked ? [1, 1.4, 1] : 1 }}
              transition={{ duration: 0.3 }}
            >
              {liked ? '❤️' : '🤍'}
            </motion.span>
            {liked ? 'Liked!' : 'Like'}
          </motion.button>
        </div>

        {/* Progress */}
        <div style={{ padding: '20px', background: 'var(--bg-primary)', borderRadius: '12px', gridColumn: '1 / -1' }}>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '12px', fontWeight: '600' }}>PROGRESS FEEDBACK</p>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <input
              type="range"
              min={0}
              max={100}
              value={progress}
              onChange={e => setProgress(Number(e.target.value))}
              style={{ flex: 1 }}
            />
            <span style={{ fontSize: '13px', color: 'var(--accent-start)', fontWeight: '700', width: '36px' }}>{progress}%</span>
          </div>
          <div style={{ height: '8px', background: 'var(--border)', borderRadius: '4px', marginTop: '12px', overflow: 'hidden' }}>
            <motion.div
              animate={{ width: `${progress}%` }}
              style={{ height: '100%', background: progress === 100 ? 'var(--success)' : 'linear-gradient(90deg, var(--accent-start), var(--accent-end))', borderRadius: '4px' }}
              transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            />
          </div>
          {progress === 100 && <p style={{ fontSize: '12px', color: 'var(--success)', marginTop: '8px', fontWeight: '600' }}>✓ Complete!</p>}
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

const feedbackAnnotations = [
  { id: 'hover', x: 3, y: 10, width: 45, height: 30, title: 'Hover State', description: 'Buttons change color or scale on hover — confirms they\'re interactive before the user commits to clicking.' },
  { id: 'active', x: 3, y: 55, width: 45, height: 30, title: 'Active/Pressed State', description: 'Visual press effect (scale down) confirms the click registered. Without this, users double-click.' },
]

function FeedbackMock() {
  const [hover, setHover] = useState(null)
  return (
    <div style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', padding: '32px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      {['Primary', 'Secondary', 'Danger'].map((label, i) => {
        const colors = [
          'linear-gradient(135deg, var(--accent-start), var(--accent-end))',
          'var(--bg-primary)',
          'rgba(239,68,68,0.15)',
        ]
        return (
          <motion.button
            key={label}
            onHoverStart={() => setHover(i)}
            onHoverEnd={() => setHover(null)}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: '11px 22px',
              background: colors[i],
              border: i === 1 ? '1px solid var(--border)' : i === 2 ? '1px solid var(--error)' : 'none',
              borderRadius: '8px',
              color: i === 2 ? 'var(--error)' : 'var(--text-primary)',
              cursor: 'pointer',
              fontWeight: '700',
              fontSize: '14px',
              boxShadow: hover === i ? (i === 0 ? '0 8px 20px rgba(99,102,241,0.3)' : '0 4px 12px rgba(0,0,0,0.2)') : 'none',
              transition: 'box-shadow 0.2s ease',
            }}
          >
            {label}
          </motion.button>
        )
      })}
    </div>
  )
}

export default function VisualFeedback() {
  return (
    <ChapterLayout
      hero={
        <div style={{ textAlign: 'center', padding: '24px 0' }}>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: '900', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '16px' }}>
            Every action needs a<br /><span className="gradient-text">visible reaction.</span>
          </h1>
          <p style={{ fontSize: '18px', color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto' }}>
            Visual feedback turns a static interface into a conversation. Without it, users feel lost.
          </p>
        </div>
      }
      playground={<FeedbackPlayground />}
      goodBad={
        <GoodBadToggle
          bad={
            <div style={{ padding: '24px', background: 'var(--bg-card)', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }}>
              <button style={{ padding: '10px 20px', background: '#2a2a35', border: 'none', borderRadius: '8px', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '14px' }}>
                Submit (no feedback)
              </button>
              <input style={{ background: '#1a1a24', border: '1px solid #2a2a35', borderRadius: '6px', padding: '10px', color: 'var(--text-primary)', fontSize: '14px', width: '200px' }} placeholder="No focus style" />
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Nothing changes when you interact. Did it work?</p>
            </div>
          }
          good={
            <div style={{ padding: '24px', background: 'var(--bg-card)', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }}>
              <motion.button whileHover={{ scale: 1.03, boxShadow: '0 6px 16px rgba(99,102,241,0.3)' }} whileTap={{ scale: 0.97 }} style={{ padding: '10px 20px', background: 'linear-gradient(135deg, var(--accent-start), var(--accent-end))', border: 'none', borderRadius: '8px', color: 'white', cursor: 'pointer', fontSize: '14px', fontWeight: '700' }}>
                Submit (hover me!)
              </motion.button>
              <input style={{ background: 'var(--bg-primary)', border: '1px solid var(--border)', borderRadius: '6px', padding: '10px', color: 'var(--text-primary)', fontSize: '14px', width: '200px', outline: 'none', transition: 'border-color 0.2s' }}
                placeholder="Focus for ring..."
                onFocus={e => e.target.style.borderColor = 'var(--accent-start)'}
                onBlur={e => e.target.style.borderColor = 'var(--border)'}
              />
              <p style={{ fontSize: '13px', color: 'var(--success)' }}>Clear feedback at every step ✓</p>
            </div>
          }
          badLabel="Silent Interface"
          goodLabel="Responsive Interface"
        />
      }
      spotlight={
        <SpotlightCard appName="Interactive Buttons" tagline="Hover, active, focus, disabled — every state should be visually distinct." principleTags={['feedback', 'contrast', 'color']}>
          <AnnotationOverlay annotations={feedbackAnnotations}>
            <FeedbackMock />
          </AnnotationOverlay>
        </SpotlightCard>
      }
      takeaway={
        <div style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.08))', border: '1px solid rgba(99,102,241,0.25)', borderRadius: 'var(--radius-xl)', padding: '32px 40px', textAlign: 'center' }}>
          <p style={{ fontSize: '24px', fontWeight: '800', letterSpacing: '-0.02em' }}>"Design every state — hover, active, focus, disabled, error, loading, success."</p>
        </div>
      }
    />
  )
}
