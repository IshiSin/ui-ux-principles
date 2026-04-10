import { Suspense, lazy, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import useProgress from '../store/useProgress'

const caseMap = {
  google: lazy(() => import('../components/casestudies/GoogleSearch')),
  spotify: lazy(() => import('../components/casestudies/Spotify')),
  airbnb: lazy(() => import('../components/casestudies/Airbnb')),
  whatsapp: lazy(() => import('../components/casestudies/WhatsApp')),
  zomato: lazy(() => import('../components/casestudies/ZomatoSwiggy')),
}

function Skeleton() {
  return (
    <div style={{ padding: '48px 32px', maxWidth: '900px', margin: '0 auto' }}>
      {[1, 2, 3].map(i => (
        <div key={i} style={{
          height: i === 1 ? '120px' : '220px',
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

export default function CaseStudyPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { markVisited } = useProgress()

  useEffect(() => {
    if (slug) markVisited(slug)
  }, [slug, markVisited])

  const Case = caseMap[slug]

  if (!Case) {
    return (
      <div style={{ padding: '80px 32px', textAlign: 'center' }}>
        <h2 style={{ color: 'var(--text-primary)', marginBottom: '16px' }}>Case study not found</h2>
        <button onClick={() => navigate('/case/google')} style={{ padding: '10px 20px', background: 'var(--accent-start)', border: 'none', borderRadius: '8px', color: 'white', cursor: 'pointer' }}>
          Back to Google Search
        </button>
      </div>
    )
  }

  return (
    <Suspense fallback={<Skeleton />}>
      <Case />
    </Suspense>
  )
}
