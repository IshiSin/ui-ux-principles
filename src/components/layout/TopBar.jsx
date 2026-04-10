import { useLocation } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { motion } from 'framer-motion'
import useProgress from '../../store/useProgress'
import { chapters, flows, cases } from '../../data/chapters'

function getSectionTitle(pathname) {
  const parts = pathname.split('/')
  const type = parts[1]
  const slug = parts[2]

  if (type === 'chapter') {
    const c = chapters.find(x => x.slug === slug)
    return c ? c.title : 'Chapter'
  }
  if (type === 'flow') {
    const f = flows.find(x => x.slug === slug)
    return f ? f.title : 'Flow Lab'
  }
  if (type === 'case') {
    const c = cases.find(x => x.slug === slug)
    return c ? c.title : 'Case Study'
  }
  if (type === 'map') return 'Principle Map'
  return 'UX Principles'
}

export default function TopBar({ onMenuClick, sidebarWidth }) {
  const location = useLocation()
  const { visited, total } = useProgress()
  const visitedCount = visited.length
  const progress = total > 0 ? visitedCount / total : 0
  const title = getSectionTitle(location.pathname)

  return (
    <header style={{
      position: 'fixed',
      top: 0,
      left: sidebarWidth,
      right: 0,
      height: 'var(--topbar-height)',
      background: 'rgba(255, 255, 255, 0.9)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)',
      zIndex: 30,
      display: 'flex',
      alignItems: 'center',
      padding: '0 24px',
      gap: '16px',
      transition: 'left 0.25s ease',
    }}>
      <button
        onClick={onMenuClick}
        style={{
          display: 'none',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: 'var(--text-secondary)',
          padding: '4px',
          borderRadius: '6px',
        }}
        className="mobile-menu-btn"
      >
        <Menu size={20} />
      </button>

      <h1 style={{
        fontSize: '15px',
        fontWeight: '600',
        color: 'var(--text-primary)',
        flex: 1,
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      }}>
        {title}
      </h1>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
        <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
          {visitedCount}/{total}
        </span>
        <div style={{
          width: '120px',
          height: '4px',
          background: 'var(--border)',
          borderRadius: '2px',
          overflow: 'hidden',
        }}>
          <motion.div
            animate={{ width: `${progress * 100}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            style={{
              height: '100%',
              background: 'linear-gradient(90deg, var(--accent-start), var(--accent-end))',
              borderRadius: '2px',
            }}
          />
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </header>
  )
}
