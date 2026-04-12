import { motion } from 'framer-motion'

let sectionIndex = 0

function SectionDivider({ label, index }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '48px',
      paddingTop: '28px',
    }}>
      <span style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '10px',
        fontWeight: '500',
        color: 'var(--accent-start)',
        letterSpacing: '0.06em',
        flexShrink: 0,
        opacity: 0.85,
      }}>
        {String(index).padStart(2, '0')}
      </span>
      <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
      <span style={{
        fontFamily: 'var(--font-sans)',
        fontSize: '9px',
        fontWeight: '700',
        letterSpacing: '0.16em',
        color: 'var(--text-secondary)',
        textTransform: 'uppercase',
        flexShrink: 0,
      }}>
        {label}
      </span>
      <div style={{ width: '24px', height: '1px', background: 'var(--border)' }} />
    </div>
  )
}

function Section({ label, children, index, delay = 0 }) {
  if (!children) return null
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay, ease: [0.25, 0.1, 0.25, 1] }}
      style={{ marginBottom: '96px' }}
    >
      {label && <SectionDivider label={label} index={index} />}
      {children}
    </motion.div>
  )
}

export default function ChapterLayout({ hero, playground, insight, goodBad, takeaway }) {
  return (
    <div style={{
      maxWidth: 'var(--content-max)',
      margin: '0 auto',
      padding: '60px 36px 120px',
    }}>
      {/* Hero, no divider, just comes in */}
      <motion.div
        className="chapter-hero"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        style={{ marginBottom: '96px' }}
      >
        {hero}
      </motion.div>

      <Section label="Playground" index={1} delay={0.05}>{playground}</Section>
      <Section label="Good vs Bad" index={2} delay={0.05}>{goodBad}</Section>
      <Section index={3} delay={0.05}>{insight}</Section>
      <Section label="Takeaway" index={4} delay={0.05}>{takeaway}</Section>
    </div>
  )
}
