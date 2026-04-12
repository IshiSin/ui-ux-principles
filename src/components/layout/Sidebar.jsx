import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Layers, Circle, AlignLeft, Group, Copy, Maximize, Palette, Type, Zap, Brain,
  UserPlus, ShoppingCart, Search, AlertTriangle,
  ChevronLeft, ChevronRight
} from 'lucide-react'
import { chapters, flows } from '../../data/chapters'
import useProgress from '../../store/useProgress'

const iconMap = {
  Layers, Circle, AlignLeft, Group, Copy, Maximize, Palette, Type, Zap, Brain,
  UserPlus, ShoppingCart, Search, AlertTriangle,
}

function NavItem({ icon, label, path, collapsed, isActive, isVisited }) {
  const navigate = useNavigate()
  const Icon = iconMap[icon] || Layers
  const [hovered, setHovered] = useState(false)

  return (
    <button
      onClick={() => navigate(path)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '9px',
        width: '100%',
        padding: collapsed ? '9px 0' : '7px 10px',
        justifyContent: collapsed ? 'center' : 'flex-start',
        background: isActive ? 'rgba(194, 74, 0, 0.07)' : (hovered ? 'rgba(0,0,0,0.04)' : 'transparent'),
        border: 'none',
        borderLeft: collapsed ? 'none' : `2px solid ${isActive ? 'var(--accent-start)' : 'transparent'}`,
        color: isActive ? 'var(--accent-start)' : (hovered ? 'var(--text-primary)' : 'var(--text-secondary)'),
        cursor: 'pointer',
        transition: 'all var(--transition-fast)',
        flexShrink: 0,
        textAlign: 'left',
        borderRadius: collapsed ? '6px' : '0 6px 6px 0',
      }}
    >
      {collapsed ? (
        <Icon
          size={14}
          style={{ color: isActive ? 'var(--accent-start)' : 'inherit', flexShrink: 0 }}
        />
      ) : (
        <>
          <span style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '13px',
            fontWeight: isActive ? '600' : '400',
            flex: 1,
            lineHeight: 1.3,
          }}>
            {label}
          </span>
        </>
      )}
    </button>
  )
}

function NavSection({ title, sectionNum, items, pathPrefix, collapsed, location }) {
  const { isVisited } = useProgress()

  return (
    <div style={{ marginBottom: '24px' }}>
      {!collapsed ? (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '7px',
          padding: '0 14px 7px 0',
          marginBottom: '2px',
        }}>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '9px',
            fontWeight: '500',
            color: 'var(--accent-start)',
            letterSpacing: '0.04em',
            opacity: 0.9,
          }}>
            {String(sectionNum).padStart(2, '0')}
          </span>
          <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
          <span style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '9px',
            fontWeight: '700',
            letterSpacing: '0.14em',
            color: 'var(--text-secondary)',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}>
            {title}
          </span>
        </div>
      ) : (
        <div style={{ height: '1px', background: 'var(--border)', margin: '6px 10px' }} />
      )}

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1px',
      }}>
        {items.map(item => {
          const path = `${pathPrefix}/${item.slug}`
          const isActive = location.pathname === path
          return (
            <NavItem
              key={item.id}
              icon={item.icon}
              label={item.title}
              path={path}
              collapsed={collapsed}
              isActive={isActive}
              isVisited={isVisited(item.id)}
            />
          )
        })}
      </div>
    </div>
  )
}

export default function Sidebar({ mobileOpen, onMobileClose }) {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { isVisited } = useProgress()

  const width = collapsed ? 52 : 248

  return (
    <>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onMobileClose}
            style={{
              position: 'fixed', inset: 0,
              background: 'rgba(24, 20, 15, 0.5)',
              zIndex: 40, display: 'none',
            }}
            className="mobile-overlay"
          />
        )}
      </AnimatePresence>

      <motion.aside
        animate={{ width }}
        transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          height: '100vh',
          background: 'var(--bg-card)',
          borderRight: '1px solid var(--border)',
          zIndex: 50,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Brand */}
        <div style={{
          padding: collapsed ? '14px 0' : '18px 14px 14px',
          display: 'flex',
          alignItems: collapsed ? 'center' : 'flex-end',
          justifyContent: collapsed ? 'center' : 'space-between',
          borderBottom: '1px solid var(--border)',
          minHeight: '60px',
          flexShrink: 0,
        }}>
          {!collapsed && (
            <motion.button
              onClick={() => navigate('/')}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.15 }}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, textAlign: 'left' }}
            >
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '20px',
                fontWeight: '800',
                fontStyle: 'italic',
                lineHeight: 1,
                letterSpacing: '-0.02em',
                background: 'linear-gradient(135deg, var(--accent-start), var(--accent-end))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                UI/UX
              </div>
              <div style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '10px',
                fontWeight: '500',
                color: 'var(--text-secondary)',
                letterSpacing: '0.08em',
                marginTop: '3px',
              }}>
                for beginners
              </div>
            </motion.button>
          )}

          {collapsed && (
            <button
              onClick={() => navigate('/')}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                fontFamily: 'var(--font-display)',
                fontSize: '15px', fontWeight: '600', fontStyle: 'italic',
                color: 'var(--text-primary)', padding: 0,
              }}
            >
              <span style={{
                background: 'linear-gradient(135deg, var(--accent-start), var(--accent-end))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontStyle: 'italic',
                fontWeight: '800',
              }}>U</span>
            </button>
          )}

          <button
            onClick={() => setCollapsed(!collapsed)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--text-secondary)', padding: '4px',
              display: 'flex', alignItems: 'center',
              borderRadius: '4px',
              transition: 'color var(--transition-fast)',
              flexShrink: 0,
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-start)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
          >
            {collapsed ? <ChevronRight size={13} /> : <ChevronLeft size={13} />}
          </button>
        </div>

        {/* Nav */}
        <nav style={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          padding: collapsed ? '14px 0' : '18px 0 18px 14px',
          scrollbarWidth: 'none',
        }}>
          <style>{`nav::-webkit-scrollbar { display: none; }`}</style>

          <NavSection
            title="Principles"
            sectionNum={1}
            items={chapters}
            pathPrefix="/chapter"
            collapsed={collapsed}
            location={location}
          />
          <NavSection
            title="Flow Lab"
            sectionNum={2}
            items={flows}
            pathPrefix="/flow"
            collapsed={collapsed}
            location={location}
          />
        </nav>
      </motion.aside>

      <style>{`
        @media (max-width: 768px) {
          .mobile-overlay { display: block !important; }
        }
      `}</style>
    </>
  )
}
