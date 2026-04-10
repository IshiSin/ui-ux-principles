import { Suspense, lazy, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import useProgress from '../store/useProgress'

const flowMap = {
  onboarding: lazy(() => import('../components/flowlab/OnboardingFlow')),
  checkout: lazy(() => import('../components/flowlab/CheckoutFlow')),
  search: lazy(() => import('../components/flowlab/SearchFlow')),
  error: lazy(() => import('../components/flowlab/ErrorRecoveryFlow')),
}

function Skeleton() {
  return (
    <div style={{ padding: '48px 32px', maxWidth: '900px', margin: '0 auto' }}>
      {[1, 2].map(i => (
        <div key={i} style={{
          height: '280px',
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

export default function FlowLabPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { markVisited } = useProgress()

  useEffect(() => {
    if (slug) markVisited(slug)
  }, [slug, markVisited])

  const Flow = flowMap[slug]

  if (!Flow) {
    return (
      <div style={{ padding: '80px 32px', textAlign: 'center' }}>
        <h2 style={{ color: 'var(--text-primary)', marginBottom: '16px' }}>Flow not found</h2>
        <button onClick={() => navigate('/flow/onboarding')} style={{ padding: '10px 20px', background: 'var(--accent-start)', border: 'none', borderRadius: '8px', color: 'white', cursor: 'pointer' }}>
          Back to Onboarding
        </button>
      </div>
    )
  }

  return (
    <Suspense fallback={<Skeleton />}>
      <Flow />
    </Suspense>
  )
}
