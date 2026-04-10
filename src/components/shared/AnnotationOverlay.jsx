import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function Hotspot({ annotation, onHover, active }) {
  return (
    <div
      onMouseEnter={() => onHover(annotation.id)}
      onMouseLeave={() => onHover(null)}
      onTouchStart={() => onHover(active === annotation.id ? null : annotation.id)}
      style={{
        position: 'absolute',
        left: `${annotation.x}%`,
        top: `${annotation.y}%`,
        width: `${annotation.width || 10}%`,
        height: `${annotation.height || 10}%`,
        cursor: 'pointer',
        zIndex: 10,
      }}
    >
      {/* Pulsing dot */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '12px',
        height: '12px',
        borderRadius: '50%',
        background: active === annotation.id
          ? 'var(--accent-start)'
          : 'rgba(99,102,241,0.7)',
        boxShadow: active === annotation.id
          ? '0 0 0 4px rgba(99,102,241,0.3)'
          : 'none',
        zIndex: 11,
        transition: 'all var(--transition-fast)',
      }}>
        {active !== annotation.id && (
          <div style={{
            position: 'absolute',
            inset: '-4px',
            borderRadius: '50%',
            border: '2px solid rgba(99,102,241,0.5)',
            animation: 'pulse-ring 1.5s ease-out infinite',
          }} />
        )}
      </div>
    </div>
  )
}

function Callout({ annotation }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: -4 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -4 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      style={{
        position: 'absolute',
        left: `${Math.min(annotation.x + (annotation.width || 10) + 2, 60)}%`,
        top: `${annotation.y}%`,
        maxWidth: '220px',
        background: 'var(--bg-card)',
        border: '1px solid var(--accent-start)',
        borderRadius: 'var(--radius-md)',
        padding: '12px 14px',
        zIndex: 20,
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        pointerEvents: 'none',
      }}
    >
      <p style={{ fontSize: '12px', fontWeight: '700', color: 'var(--accent-start)', marginBottom: '4px' }}>
        {annotation.title}
      </p>
      <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
        {annotation.description}
      </p>
    </motion.div>
  )
}

export default function AnnotationOverlay({ children, annotations = [] }) {
  const [activeId, setActiveId] = useState(null)
  const active = annotations.find(a => a.id === activeId)

  return (
    <div style={{ position: 'relative', userSelect: 'none' }}>
      {children}
      {annotations.map(ann => (
        <Hotspot
          key={ann.id}
          annotation={ann}
          onHover={setActiveId}
          active={activeId}
        />
      ))}
      <AnimatePresence>
        {active && <Callout key={active.id} annotation={active} />}
      </AnimatePresence>
    </div>
  )
}
