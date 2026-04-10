import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export default function FlowStep({ stepNumber, title, children, isActive, isComplete }) {
  return (
    <div style={{
      display: 'flex',
      gap: '16px',
      opacity: isActive || isComplete ? 1 : 0.4,
      transition: 'opacity var(--transition-base)',
    }}>
      {/* Step indicator */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
        <motion.div
          animate={{
            background: isComplete
              ? 'var(--success)'
              : isActive
              ? 'linear-gradient(135deg, var(--accent-start), var(--accent-end))'
              : 'var(--bg-card)',
            borderColor: isComplete ? 'var(--success)' : isActive ? 'var(--accent-start)' : 'var(--border)',
          }}
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            border: '2px solid',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '13px',
            fontWeight: '700',
            color: 'var(--text-primary)',
            flexShrink: 0,
          }}
        >
          <motion.span
            animate={{ opacity: 1 }}
            key={isComplete ? 'check' : stepNumber}
          >
            {isComplete ? <Check size={14} /> : stepNumber}
          </motion.span>
        </motion.div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, paddingBottom: '24px' }}>
        <h4 style={{
          fontSize: '15px',
          fontWeight: '600',
          color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
          marginBottom: '8px',
        }}>
          {title}
        </h4>
        <motion.div
          animate={{ height: isActive ? 'auto' : 0, opacity: isActive ? 1 : 0 }}
          style={{ overflow: 'hidden' }}
          transition={{ duration: 0.25 }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  )
}
