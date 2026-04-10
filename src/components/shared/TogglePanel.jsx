import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Settings, X } from 'lucide-react'

function Toggle({ label, description, value, onChange }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'flex-start',
      gap: '12px',
      padding: '10px 0',
      borderBottom: '1px solid var(--border)',
    }}>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '2px' }}>
          {label}
        </p>
        {description && (
          <p style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
            {description}
          </p>
        )}
      </div>
      <button
        onClick={() => onChange(!value)}
        style={{
          width: '36px',
          height: '20px',
          borderRadius: '10px',
          border: 'none',
          cursor: 'pointer',
          background: value
            ? 'linear-gradient(135deg, var(--accent-start), var(--accent-end))'
            : 'var(--border)',
          position: 'relative',
          flexShrink: 0,
          transition: 'background var(--transition-base)',
        }}
        role="switch"
        aria-checked={value}
      >
        <motion.span
          animate={{ x: value ? 18 : 2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          style={{
            display: 'block',
            width: '16px',
            height: '16px',
            borderRadius: '50%',
            background: 'white',
            position: 'absolute',
            top: '2px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
          }}
        />
      </button>
    </div>
  )
}

export default function TogglePanel({ toggles = [], title = 'Settings' }) {
  const [open, setOpen] = useState(false)
  const [isMobile] = useState(() => window.innerWidth < 768)

  if (isMobile) {
    return (
      <>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setOpen(true)}
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--accent-start), var(--accent-end))',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 20px rgba(99,102,241,0.4)',
            zIndex: 100,
          }}
        >
          <Settings size={20} color="white" />
        </motion.button>

        <AnimatePresence>
          {open && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpen(false)}
                style={{
                  position: 'fixed', inset: 0,
                  background: 'rgba(0,0,0,0.5)',
                  zIndex: 101,
                }}
              />
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                style={{
                  position: 'fixed',
                  bottom: 0, left: 0, right: 0,
                  background: 'var(--bg-card)',
                  borderTopLeftRadius: 'var(--radius-xl)',
                  borderTopRightRadius: 'var(--radius-xl)',
                  padding: '24px',
                  zIndex: 102,
                  maxHeight: '70vh',
                  overflowY: 'auto',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <h3 style={{ fontWeight: '700' }}>{title}</h3>
                  <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                    <X size={18} />
                  </button>
                </div>
                {toggles.map(t => (
                  <Toggle key={t.id} {...t} />
                ))}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </>
    )
  }

  return (
    <div style={{
      position: 'sticky',
      top: '24px',
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '16px',
      minWidth: '220px',
      maxWidth: '240px',
    }}>
      <h3 style={{ fontSize: '13px', fontWeight: '700', marginBottom: '4px' }}>{title}</h3>
      {toggles.map(t => (
        <Toggle key={t.id} {...t} />
      ))}
    </div>
  )
}
