import { Suspense, lazy, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Sidebar from './components/layout/Sidebar'
import TopBar from './components/layout/TopBar'

const ChapterPage = lazy(() => import('./pages/ChapterPage'))
const FlowLabPage = lazy(() => import('./pages/FlowLabPage'))
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'))
const PrincipleMapPage = lazy(() => import('./pages/PrincipleMapPage'))

function PageSkeleton() {
  return (
    <div style={{ padding: '48px 32px', maxWidth: '900px', margin: '0 auto' }}>
      {[1, 2, 3].map(i => (
        <div key={i} style={{
          height: i === 1 ? '80px' : '200px',
          background: 'var(--bg-card)',
          borderRadius: 'var(--radius-lg)',
          marginBottom: '24px',
          animation: 'pulse 1.5s ease-in-out infinite alternate',
        }} />
      ))}
      <style>{`@keyframes pulse { from { opacity: 0.4; } to { opacity: 0.8; } }`}</style>
    </div>
  )
}

function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [sidebarCollapsed] = useState(false)
  const location = useLocation()
  const sidebarWidth = sidebarCollapsed ? 60 : 260

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />
      <div style={{
        flex: 1,
        marginLeft: sidebarWidth,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        transition: 'margin-left 0.25s ease',
      }}
        className="main-content"
      >
        <TopBar
          onMenuClick={() => setMobileOpen(true)}
          sidebarWidth={sidebarWidth}
        />
        <main style={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          marginTop: 'var(--topbar-height)',
        }}>
          <Suspense fallback={<PageSkeleton />}>
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
              >
                <Routes location={location}>
                  <Route path="/" element={<Navigate to="/chapter/hierarchy" replace />} />
                  <Route path="/chapter/:slug" element={<ChapterPage />} />
                  <Route path="/flow/:slug" element={<FlowLabPage />} />
                  <Route path="/case/:slug" element={<CaseStudyPage />} />
                  <Route path="/map" element={<PrincipleMapPage />} />
                </Routes>
              </motion.div>
            </AnimatePresence>
          </Suspense>
        </main>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .main-content { margin-left: 0 !important; }
        }
      `}</style>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  )
}
