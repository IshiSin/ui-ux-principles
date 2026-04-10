import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { chapters } from '../../data/chapters'

const slugToTitle = Object.fromEntries(chapters.map(c => [c.slug, c.title]))

export default function PrincipleTag({ principle }) {
  const navigate = useNavigate()
  const title = slugToTitle[principle] || principle

  return (
    <motion.button
      onClick={() => navigate(`/chapter/${principle}`)}
      whileHover={{ scale: 1.05, boxShadow: '0 0 12px rgba(99,102,241,0.4)' }}
      whileTap={{ scale: 0.97 }}
      style={{
        padding: '4px 10px',
        borderRadius: '100px',
        fontSize: '11px',
        fontWeight: '600',
        cursor: 'pointer',
        background: 'rgba(99,102,241,0.1)',
        border: '1px solid rgba(99,102,241,0.4)',
        color: 'var(--accent-start)',
        transition: 'all var(--transition-fast)',
        letterSpacing: '0.02em',
      }}
    >
      {title}
    </motion.button>
  )
}
