import { useLocation } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { motion } from 'framer-motion'
import useProgress from '../../store/useProgress'
import { chapters, flows } from '../../data/chapters'

function getSectionInfo(pathname) {
  const parts = pathname.split('/')
  const type = parts[1]
  const slug = parts[2]

  if (type === 'chapter') {
    const c = chapters.find(x => x.slug === slug)
    return { title: c ? c.title : 'Chapter', type: 'Principle' }
  }
  if (type === 'flow') {
    const f = flows.find(x => x.slug === slug)
    return { title: f ? f.title : 'Flow Lab', type: 'Flow Lab' }
  }
  if (type === 'map') return { title: 'Principle Map', type: 'Overview' }
  return { title: 'UX Principles', type: '' }
}

export default function TopBar({ onMenuClick, sidebarWidth }) {
  const location = useLocation()
  const { visited, total } = useProgress()
  const visitedCount = visited.length
  const progress = total > 0 ? visitedCount / total : 0
  const { title, type } = getSectionInfo(location.pathname)

  return (
    <header style={{
      position: 'fixed',
      top: 0,
      left: sidebarWidth,
      right: 0,
      height: 'var(--topbar-height)',
      background: 'var(--bg-card)',
      borderBottom: '1px solid var(--border)',
      zIndex: 30,
      display: 'flex',
      alignItems: 'center',
      padding: '0 28px',
      gap: '16px',
      transition: 'left 0.22s cubic-bezier(0.4,0,0.2,1)',
    }}>

      <button
        onClick={onMenuClick}
        style={{
          display: 'none',
          background: 'none', border: 'none', cursor: 'pointer',
          color: 'var(--text-secondary)', padding: '4px', borderRadius: '4px',
          flexShrink: 0,
        }}
        className="mobile-menu-btn"
        onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
        onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
      >
        <Menu size={17} />
      </button>

      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'baseline',
        gap: '8px',
        overflow: 'hidden',
      }}>
        {type && (
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '9px',
            fontWeight: '500',
            letterSpacing: '0.1em',
            color: 'var(--accent-start)',
            textTransform: 'uppercase',
            flexShrink: 0,
            opacity: 0.9,
          }}>
            {type}
          </span>
        )}
        {type && (
          <span style={{ color: 'var(--border)', fontSize: '12px', flexShrink: 0 }}>/</span>
        )}
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontStyle: 'italic',
          fontSize: '17px',
          fontWeight: '500',
          color: 'var(--text-primary)',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          lineHeight: 1,
          letterSpacing: '-0.01em',
        }}>
          {title}
        </h1>
      </div>

      {/* Progress */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        flexShrink: 0,
      }}>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '10px',
          fontWeight: '400',
          color: 'var(--text-secondary)',
          fontVariantNumeric: 'tabular-nums',
          letterSpacing: '0.02em',
        }}>
          {visitedCount}<span style={{ opacity: 0.45, margin: '0 1px' }}>/</span>{total}
        </span>

        <div style={{
          width: '72px',
          height: '2px',
          background: 'var(--border)',
          borderRadius: '1px',
          overflow: 'hidden',
        }}>
          <motion.div
            animate={{ width: `${progress * 100}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{
              height: '100%',
              background: 'var(--accent-start)',
              borderRadius: '1px',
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
