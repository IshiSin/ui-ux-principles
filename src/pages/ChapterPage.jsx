import { Suspense, lazy, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import useProgress from '../store/useProgress'

const chapterMap = {
  hierarchy: lazy(() => import('../components/chapters/Hierarchy')),
  contrast: lazy(() => import('../components/chapters/Contrast')),
  alignment: lazy(() => import('../components/chapters/Alignment')),
  proximity: lazy(() => import('../components/chapters/Proximity')),
  repetition: lazy(() => import('../components/chapters/Repetition')),
  whitespace: lazy(() => import('../components/chapters/WhiteSpace')),
  color: lazy(() => import('../components/chapters/ColorTheory')),
  typography: lazy(() => import('../components/chapters/Typography')),
  feedback: lazy(() => import('../components/chapters/VisualFeedback')),
  gestalt: lazy(() => import('../components/chapters/GestaltPrinciples')),
}

function Skeleton() {
  return (
    <div style={{ padding: '48px 32px', maxWidth: '900px', margin: '0 auto' }}>
      {[1, 2, 3].map(i => (
        <div key={i} style={{
          height: i === 1 ? '120px' : '200px',
          background: 'var(--bg-card)',
          borderRadius: 'var(--radius-lg)',
          marginBottom: '32px',
          animation: 'pulse 1.5s ease-in-out infinite alternate',
        }} />
      ))}
      <style>{`@keyframes pulse { from { opacity: 0.3; } to { opacity: 0.7; } }`}</style>
    </div>
  )
}

export default function ChapterPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { markVisited } = useProgress()

  useEffect(() => {
    if (slug) markVisited(slug)
  }, [slug, markVisited])

  const Chapter = chapterMap[slug]

  if (!Chapter) {
    return (
      <div style={{ padding: '80px 32px', textAlign: 'center' }}>
        <h2 style={{ color: 'var(--text-primary)', marginBottom: '16px' }}>Chapter not found</h2>
        <button
          onClick={() => navigate('/chapter/hierarchy')}
          style={{ padding: '10px 20px', background: 'var(--accent-start)', border: 'none', borderRadius: '8px', color: 'white', cursor: 'pointer' }}
        >
          Back to Hierarchy
        </button>
      </div>
    )
  }

  return (
    <Suspense fallback={<Skeleton />}>
      <Chapter />
    </Suspense>
  )
}
