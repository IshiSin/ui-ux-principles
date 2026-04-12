import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function GoodBadToggle({
  good,
  bad,
  goodLabel = 'Good Design',
  badLabel = 'Bad Design',
}) {
  const [showing, setShowing] = useState('bad')
  const isGood = showing === 'good'

  return (
    <div>
      {/* Toggle bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        marginBottom: '28px',
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-md)',
        padding: '4px',
        width: 'fit-content',
      }}>
        <motion.button
          onClick={() => setShowing('bad')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          style={{
            padding: '7px 16px',
            borderRadius: '6px',
            border: 'none',
            cursor: 'pointer',
            fontSize: '13px',
            fontWeight: '600',
            background: !isGood ? 'rgba(239,68,68,0.15)' : 'transparent',
            color: !isGood ? 'var(--error)' : 'var(--text-secondary)',
            transition: 'all var(--transition-base)',
          }}
        >
          {badLabel}
        </motion.button>
        <motion.button
          onClick={() => setShowing('good')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          style={{
            padding: '7px 16px',
            borderRadius: '6px',
            border: 'none',
            cursor: 'pointer',
            fontSize: '13px',
            fontWeight: '600',
            background: isGood ? 'rgba(34,197,94,0.15)' : 'transparent',
            color: isGood ? 'var(--success)' : 'var(--text-secondary)',
            transition: 'all var(--transition-base)',
          }}
        >
          {goodLabel}
        </motion.button>
      </div>

      {/* Content */}
      <div style={{ position: 'relative', minHeight: '200px' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={showing}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.01 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            style={{ position: 'relative' }}
          >
            {/* Tint overlay */}
            <div style={{
              position: 'absolute',
              inset: 0,
              borderRadius: 'var(--radius-lg)',
              background: isGood ? 'rgba(34,197,94,0.04)' : 'rgba(239,68,68,0.04)',
              border: `1px solid ${isGood ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.2)'}`,
              pointerEvents: 'none',
              zIndex: 1,
            }} />
            <div style={{ position: 'relative', zIndex: 0 }}>
              {isGood ? good : bad}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
