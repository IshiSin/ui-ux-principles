import { useState } from 'react'
import TogglePanel from '../shared/TogglePanel'

const steps = [
  { label: 'Cart', icon: '🛒', desc: 'Review items before proceeding' },
  { label: 'Shipping', icon: '📦', desc: 'Enter delivery address' },
  { label: 'Payment', icon: '💳', desc: 'Secure payment information' },
  { label: 'Confirm', icon: '✅', desc: 'Review and place order' },
]

export default function CheckoutFlow() {
  const [step, setStep] = useState(0)
  const [settings, setSettings] = useState({
    progressBar: true,
    guestCheckout: true,
    saveInfo: true,
    trustBadges: true,
  })

  const toggles = [
    { id: 'progressBar', label: 'Progress bar', description: 'Shows checkout steps', value: settings.progressBar, onChange: v => setSettings(s => ({ ...s, progressBar: v })) },
    { id: 'guestCheckout', label: 'Guest checkout', description: 'No account required', value: settings.guestCheckout, onChange: v => setSettings(s => ({ ...s, guestCheckout: v })) },
    { id: 'saveInfo', label: 'Save info prompt', description: 'Offer to save for next time', value: settings.saveInfo, onChange: v => setSettings(s => ({ ...s, saveInfo: v })) },
    { id: 'trustBadges', label: 'Trust badges', description: 'Security indicators', value: settings.trustBadges, onChange: v => setSettings(s => ({ ...s, trustBadges: v })) },
  ]

  return (
    <div style={{ padding: '48px 36px', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ marginBottom: '36px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '900', color: 'var(--text-primary)', marginBottom: '6px' }}>E-commerce Checkout</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Full interactive demo coming soon, explore the step structure and toggle UX patterns.</p>
      </div>

      <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
        <div style={{ flex: 1, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', padding: '44px' }}>
          {/* Progress bar */}
          {settings.progressBar && (
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '14px', left: '14px', right: '14px', height: '2px', background: 'var(--border)' }} />
                <div style={{ position: 'absolute', top: '14px', left: '14px', height: '2px', background: 'linear-gradient(90deg, var(--accent-start), var(--accent-end))', width: `${(step / (steps.length - 1)) * (100 - 28/900*100)}%`, transition: 'width 0.3s ease' }} />
                {steps.map((s, i) => (
                  <div key={i} onClick={() => setStep(i)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer', zIndex: 1 }}>
                    <div style={{
                      width: '28px', height: '28px', borderRadius: '50%',
                      background: i <= step ? 'linear-gradient(135deg, var(--accent-start), var(--accent-end))' : 'var(--bg-primary)',
                      border: `2px solid ${i <= step ? 'var(--accent-start)' : 'var(--border)'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '14px',
                      transition: 'all 0.3s ease',
                    }}>
                      {i < step ? '✓' : <span style={{ fontSize: '11px', color: i <= step ? 'white' : 'var(--text-secondary)' }}>{i + 1}</span>}
                    </div>
                    <span style={{ fontSize: '11px', color: i === step ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: i === step ? '700' : '400' }}>
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Current step content */}
          <div style={{ textAlign: 'center', padding: '40px 24px' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>{steps[step].icon}</div>
            <h2 style={{ fontSize: '22px', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '8px' }}>{steps[step].label}</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>{steps[step].desc}</p>
            <div style={{ background: 'var(--bg-primary)', border: '2px dashed var(--border)', borderRadius: '12px', padding: '32px', marginBottom: '24px' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Interactive form coming soon</p>
            </div>

            {settings.trustBadges && (
              <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '24px' }}>
                {['🔒 Secure', '🛡️ Protected', '↩️ Returns'].map(b => (
                  <span key={b} style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{b}</span>
                ))}
              </div>
            )}

            {settings.guestCheckout && step === 0 && (
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                <span style={{ color: 'var(--accent-start)', cursor: 'pointer', fontWeight: '600' }}>Continue as guest</span>, no account needed
              </p>
            )}

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              {step > 0 && <button onClick={() => setStep(s => s - 1)} style={{ padding: '10px 20px', background: 'var(--bg-primary)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '14px' }}>← Back</button>}
              <button onClick={() => setStep(s => Math.min(s + 1, steps.length - 1))} style={{ padding: '10px 24px', background: 'linear-gradient(135deg, var(--accent-start), var(--accent-end))', border: 'none', borderRadius: '8px', color: 'white', fontWeight: '700', fontSize: '14px', cursor: 'pointer' }}>
                {step === steps.length - 1 ? 'Place Order' : 'Continue →'}
              </button>
            </div>
          </div>
        </div>

        <TogglePanel toggles={toggles} title="Checkout Patterns" />
      </div>
    </div>
  )
}
