import PrincipleTag from './PrincipleTag'

export default function SpotlightCard({ appName, tagline, children, principleTags = [] }) {
  return (
    <div className="glass-card" style={{ padding: '24px', overflow: 'hidden' }}>
      <div style={{ marginBottom: '16px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '4px' }}>
          {appName}
        </h3>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
          {tagline}
        </p>
      </div>
      <div style={{ marginBottom: '20px' }}>
        {children}
      </div>
      {principleTags.length > 0 && (
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
          {principleTags.map(tag => <PrincipleTag key={tag} principle={tag} />)}
        </div>
      )}
    </div>
  )
}
