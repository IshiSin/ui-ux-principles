import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Layers, Circle, AlignLeft, Group, Copy, Maximize, Palette, Type, Zap, Brain,
  UserPlus, ShoppingCart, Search, AlertTriangle,
  Globe, Music, Home, MessageCircle, Utensils,
  Map, ChevronLeft, ChevronRight, Menu, X
} from 'lucide-react'
import { chapters, flows, cases } from '../../data/chapters'
import useProgress from '../../store/useProgress'

const iconMap = {
  Layers, Circle, AlignLeft, Group, Copy, Maximize, Palette, Type, Zap, Brain,
  UserPlus, ShoppingCart, Search, AlertTriangle,
  Globe, Music, Home, MessageCircle, Utensils, Map
}

function NavItem({ icon, label, path, collapsed, isActive, isVisited }) {
  const navigate = useNavigate()
  const Icon = iconMap[icon] || Layers

  return (
    <motion.button
      onClick={() => navigate(path)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        width: '100%',
        padding: collapsed ? '10px 0' : '9px 12px',
        justifyContent: collapsed ? 'center' : 'flex-start',
        borderRadius: 'var(--radius-md)',
        background: isActive
          ? 'linear-gradient(135deg, rgba(124,58,237,0.12), rgba(236,72,153,0.08))'
          : 'transparent',
        border: isActive ? '1px solid rgba(124,58,237,0.25)' : '1px solid transparent',
        color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
        cursor: 'pointer',
        transition: 'all var(--transition-base)',
        position: 'relative',
        flexShrink: 0,
      }}
    >
      <Icon
        size={16}
        style={{
          color: isActive ? 'var(--accent-start)' : 'inherit',
          flexShrink: 0,
        }}
      />
      {!collapsed && (
        <span style={{ fontSize: '13px', fontWeight: isActive ? '600' : '400', flex: 1, textAlign: 'left' }}>
          {label}
        </span>
      )}
      {!collapsed && isVisited && !isActive && (
        <span style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: 'var(--accent-start)',
          opacity: 0.6,
          flexShrink: 0,
        }} />
      )}
    </motion.button>
  )
}

function NavSection({ title, items, pathPrefix, collapsed, location }) {
  const { isVisited } = useProgress()

  return (
    <div style={{ marginBottom: '24px' }}>
      {!collapsed && (
        <p style={{
          fontSize: '10px',
          fontWeight: '700',
          letterSpacing: '0.1em',
          color: 'var(--text-secondary)',
          textTransform: 'uppercase',
          padding: '0 12px',
          marginBottom: '6px',
        }}>
          {title}
        </p>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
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

  const width = collapsed ? 60 : 260

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onMobileClose}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.6)',
              zIndex: 40,
              display: 'none',
            }}
            className="mobile-overlay"
          />
        )}
      </AnimatePresence>

      <motion.aside
        animate={{ width }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          height: '100vh',
          background: 'rgba(246, 243, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          borderRight: '1px solid var(--border)',
          zIndex: 50,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Logo */}
        <div style={{
          padding: collapsed ? '16px 0' : '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'space-between',
          borderBottom: '1px solid var(--border)',
          minHeight: '56px',
          flexShrink: 0,
        }}>
          {!collapsed && (
            <motion.button
              onClick={() => navigate('/')}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            >
              <span className="gradient-text" style={{ fontSize: '16px', fontWeight: '800', letterSpacing: '-0.02em' }}>
                UX Principles
              </span>
            </motion.button>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-secondary)',
              padding: '4px',
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
              transition: 'color var(--transition-fast)',
            }}
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        {/* Nav */}
        <nav style={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          padding: collapsed ? '16px 8px' : '16px 12px',
        }}>
          <NavSection
            title="Principles"
            items={chapters}
            pathPrefix="/chapter"
            collapsed={collapsed}
            location={location}
          />
          <NavSection
            title="Flow Lab"
            items={flows}
            pathPrefix="/flow"
            collapsed={collapsed}
            location={location}
          />
          <NavSection
            title="Case Studies"
            items={cases}
            pathPrefix="/case"
            collapsed={collapsed}
            location={location}
          />

          {/* Map link */}
          {!collapsed && (
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
              <NavItem
                icon="Map"
                label="Principle Map"
                path="/map"
                collapsed={collapsed}
                isActive={location.pathname === '/map'}
                isVisited={isVisited('map')}
              />
            </div>
          )}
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
