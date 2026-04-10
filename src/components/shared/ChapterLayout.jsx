import { motion } from 'framer-motion'

const sectionLabel = {
  fontSize: '10px',
  fontWeight: '700',
  letterSpacing: '0.12em',
  color: 'var(--accent-start)',
  textTransform: 'uppercase',
  marginBottom: '16px',
  opacity: 0.8,
}

function Section({ label, children, delay = 0 }) {
  if (!children) return null
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      style={{ marginBottom: '64px' }}
    >
      {label && <p style={sectionLabel}>{label}</p>}
      {children}
    </motion.div>
  )
}

export default function ChapterLayout({ hero, playground, goodBad, spotlight, takeaway }) {
  return (
    <div style={{
      maxWidth: 'var(--content-max)',
      margin: '0 auto',
      padding: '48px 32px 80px',
    }}>
      <Section delay={0}>{hero}</Section>
      <Section label="Playground" delay={0.05}>{playground}</Section>
      <Section label="Good vs Bad" delay={0.05}>{goodBad}</Section>
      <Section label="Real-World Spotlight" delay={0.05}>{spotlight}</Section>
      <Section label="Takeaway" delay={0.05}>{takeaway}</Section>
    </div>
  )
}
