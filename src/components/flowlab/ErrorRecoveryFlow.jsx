import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function validateCard(value) {
  const clean = value.replace(/\s/g, '')
  if (!/^\d+$/.test(clean) || clean.length < 16) return 'Invalid card number — check and retry'
  // Luhn check
  let sum = 0
  for (let i = 0; i < clean.length; i++) {
    let d = parseInt(clean[clean.length - 1 - i])
    if (i % 2 === 1) { d *= 2; if (d > 9) d -= 9 }
    sum += d
  }
  if (sum % 10 !== 0) return 'Invalid card number — check and retry'
  return null
}

function validateExpiry(value) {
  const match = value.match(/^(\d{2})\/(\d{2})$/)
  if (!match) return 'Expiry must be MM/YY format'
  const [, mm, yy] = match
  if (parseInt(mm) < 1 || parseInt(mm) > 12) return 'Invalid month'
  const year = 2000 + parseInt(yy)
  const month = parseInt(mm)
  const now = new Date()
  if (year < now.getFullYear() || (year === now.getFullYear() && month < now.getMonth() + 1)) {
    return 'Card has expired — try another card'
  }
  return null
}

function validateCVV(value) {
  if (!/^\d{3,4}$/.test(value)) return 'CVV must be 3 digits'
  return null
}

function formatCard(value) {
  return value.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})/g, '$1 ').trim()
}

function BadForm() {
  const [submitted, setSubmitted] = useState(false)
  const [card, setCard] = useState('4111111111111110')
  const [expiry, setExpiry] = useState('01/20')
  const [cvv, setCvv] = useState('12')

  const handlePay = () => {
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '24px' }}>
      <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '4px' }}>❌ Bad Error Handling</h3>
      <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '20px' }}>Clears inputs, vague banner, no guidance</p>

      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{
              background: 'rgba(239,68,68,0.15)',
              border: '1px solid var(--error)',
              borderRadius: '8px',
              padding: '12px',
              marginBottom: '16px',
              fontSize: '13px',
              color: 'var(--error)',
              fontWeight: '600',
            }}
          >
            There were errors. Please fix and try again.
          </motion.div>
        )}
      </AnimatePresence>

      {[
        { label: 'Card Number', value: card, onChange: setCard },
        { label: 'Expiry', value: expiry, onChange: setExpiry },
        { label: 'CVV', value: cvv, onChange: setCvv },
      ].map(f => (
        <div key={f.label} style={{ marginBottom: '12px' }}>
          <input
            placeholder={f.label}
            value={submitted ? '' : f.value}
            onChange={e => f.onChange(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 12px',
              background: submitted ? 'rgba(239,68,68,0.05)' : 'var(--bg-primary)',
              border: `1px solid ${submitted ? 'var(--error)' : 'var(--border)'}`,
              borderRadius: '8px',
              color: 'var(--text-primary)',
              fontSize: '14px',
              outline: 'none',
              boxSizing: 'border-box',
              transition: 'all 0.2s',
            }}
          />
        </div>
      ))}

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handlePay}
        style={{
          width: '100%',
          padding: '12px',
          background: 'var(--error)',
          border: 'none',
          borderRadius: '8px',
          color: 'white',
          fontWeight: '700',
          fontSize: '15px',
          cursor: 'pointer',
          marginTop: '4px',
        }}
      >
        Pay $99
      </motion.button>
    </div>
  )
}

function GoodForm() {
  const [card, setCard] = useState('4111111111111110')
  const [expiry, setExpiry] = useState('01/20')
  const [cvv, setCvv] = useState('12')
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handlePay = () => {
    const newErrors = {}
    const cardErr = validateCard(card)
    const expiryErr = validateExpiry(expiry)
    const cvvErr = validateCVV(cvv)
    if (cardErr) newErrors.card = cardErr
    if (expiryErr) newErrors.expiry = expiryErr
    if (cvvErr) newErrors.cvv = cvvErr
    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true)
    }
  }

  const fields = [
    { id: 'card', label: 'Card Number', value: card, onChange: v => { setCard(formatCard(v)); setErrors(e => ({ ...e, card: undefined })) }, placeholder: '4111 1111 1111 1111' },
    { id: 'expiry', label: 'Expiry Date', value: expiry, onChange: v => { setExpiry(v); setErrors(e => ({ ...e, expiry: undefined })) }, placeholder: 'MM/YY' },
    { id: 'cvv', label: 'CVV', value: cvv, onChange: v => { setCvv(v); setErrors(e => ({ ...e, cvv: undefined })) }, placeholder: '123' },
  ]

  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '24px' }}>
      <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '4px' }}>✅ Good Error Handling</h3>
      <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '20px' }}>Inline errors, specific messages, preserves valid data</p>

      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ textAlign: 'center', padding: '24px' }}
          >
            <div style={{ fontSize: '40px', marginBottom: '12px' }}>✅</div>
            <p style={{ fontWeight: '700', color: 'var(--success)', fontSize: '16px' }}>Payment successful!</p>
          </motion.div>
        )}
      </AnimatePresence>

      {!submitted && fields.map(f => (
        <div key={f.id} style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '6px' }}>
            {f.label}
          </label>
          <input
            placeholder={f.placeholder}
            value={f.value}
            onChange={e => f.onChange(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 12px',
              background: 'var(--bg-primary)',
              border: `1px solid ${errors[f.id] ? 'var(--error)' : 'var(--border)'}`,
              borderRadius: '8px',
              color: 'var(--text-primary)',
              fontSize: '14px',
              outline: 'none',
              boxSizing: 'border-box',
              transition: 'border-color 0.2s',
            }}
            onFocus={e => { if (!errors[f.id]) e.target.style.borderColor = 'var(--accent-start)' }}
            onBlur={e => { if (!errors[f.id]) e.target.style.borderColor = 'var(--border)' }}
          />
          <AnimatePresence>
            {errors[f.id] && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                style={{ fontSize: '12px', color: 'var(--error)', marginTop: '4px', fontWeight: '500' }}
              >
                {errors[f.id]}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      ))}

      {!submitted && (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handlePay}
          style={{
            width: '100%',
            padding: '12px',
            background: 'linear-gradient(135deg, var(--accent-start), var(--accent-end))',
            border: 'none',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '700',
            fontSize: '15px',
            cursor: 'pointer',
            marginTop: '4px',
          }}
        >
          Pay $99
        </motion.button>
      )}
    </div>
  )
}

export default function ErrorRecoveryFlow() {
  return (
    <div style={{ padding: '32px', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '900', color: 'var(--text-primary)', marginBottom: '8px' }}>Error & Recovery</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px', maxWidth: '600px', lineHeight: 1.6 }}>
          The most instructive comparison in form design. Both forms have the same invalid data.
          Try pressing "Pay" on each — watch how they respond differently.
        </p>
      </div>

      <div style={{ background: 'var(--bg-card)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 'var(--radius-lg)', padding: '16px 20px', marginBottom: '28px' }}>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
          <strong style={{ color: 'var(--text-primary)' }}>Pre-filled test data:</strong>{' '}
          Card <code style={{ color: 'var(--accent-start)' }}>4111 1111 1111 1110</code> (invalid Luhn),{' '}
          Expiry <code style={{ color: 'var(--accent-start)' }}>01/20</code> (expired),{' '}
          CVV <code style={{ color: 'var(--accent-start)' }}>12</code> (too short). Press Pay on both!
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <BadForm />
        <GoodForm />
      </div>

      <div style={{ marginTop: '32px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '24px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '12px' }}>What makes the difference?</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          {[
            { bad: 'Vague banner at top', good: 'Specific inline messages under each field' },
            { bad: 'All inputs cleared on error', good: 'Valid inputs preserved, only errors highlighted' },
            { bad: 'No guidance on how to fix', good: 'Each error tells exactly what\'s wrong' },
            { bad: 'User has to re-type everything', good: 'User fixes only what\'s broken' },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <p style={{ fontSize: '12px', color: 'var(--error)', fontWeight: '500' }}>❌ {item.bad}</p>
              <p style={{ fontSize: '12px', color: 'var(--success)', fontWeight: '500' }}>✓ {item.good}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
