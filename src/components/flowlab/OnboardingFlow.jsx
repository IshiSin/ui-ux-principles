import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import TogglePanel from '../shared/TogglePanel'

const EMOJIS = ['😔', '😐', '🙂', '😊', '😄']

function StepDots({ current, total, visible }) {
  if (!visible) return null
  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '24px' }}>
      {Array.from({ length: total }).map((_, i) => (
        <motion.div
          key={i}
          animate={{
            width: i === current ? '24px' : '8px',
            background: i <= current ? 'var(--accent-start)' : 'var(--border)',
          }}
          style={{ height: '8px', borderRadius: '4px', transition: 'all 0.3s ease' }}
        />
      ))}
    </div>
  )
}

function Field({ label, placeholder, value, onChange, type = 'text', useLabels }) {
  return (
    <div style={{ marginBottom: '16px' }}>
      {useLabels && (
        <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '6px' }}>
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={useLabels ? placeholder : label}
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{
          width: '100%',
          padding: '12px 14px',
          background: 'var(--bg-primary)',
          border: '1px solid var(--border)',
          borderRadius: '8px',
          color: 'var(--text-primary)',
          fontSize: '14px',
          outline: 'none',
          transition: 'border-color 0.2s',
          boxSizing: 'border-box',
        }}
        onFocus={e => e.target.style.borderColor = 'var(--accent-start)'}
        onBlur={e => e.target.style.borderColor = 'var(--border)'}
      />
    </div>
  )
}

const AVATAR_COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#22c55e', '#14b8a6']

function Step1({ data, setData, useLabels }) {
  return (
    <div>
      <h2 style={{ fontSize: '24px', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '6px' }}>Create your account</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '28px' }}>Get started in seconds</p>
      <Field label="Email address" placeholder="you@example.com" value={data.email} onChange={v => setData(d => ({ ...d, email: v }))} type="email" useLabels={useLabels} />
      <Field label="Password" placeholder="Min. 8 characters" value={data.password} onChange={v => setData(d => ({ ...d, password: v }))} type="password" useLabels={useLabels} />
    </div>
  )
}

function Step2({ data, setData, useLabels }) {
  return (
    <div>
      <h2 style={{ fontSize: '24px', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '6px' }}>Set up your profile</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '28px' }}>Tell us a bit about yourself</p>

      {/* Avatar color picker */}
      <div style={{ marginBottom: '20px' }}>
        {useLabels && <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '10px' }}>Pick your avatar color</label>}
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <div style={{
            width: '44px', height: '44px', borderRadius: '50%',
            background: data.avatarColor,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px', fontWeight: '700', color: 'white',
          }}>
            {data.name ? data.name[0].toUpperCase() : '?'}
          </div>
          {AVATAR_COLORS.map(color => (
            <button
              key={color}
              onClick={() => setData(d => ({ ...d, avatarColor: color }))}
              style={{
                width: '28px', height: '28px', borderRadius: '50%',
                background: color, border: data.avatarColor === color ? '3px solid white' : '2px solid transparent',
                cursor: 'pointer', transition: 'border 0.15s ease',
              }}
            />
          ))}
        </div>
      </div>

      <Field label="Full name" placeholder="Your name" value={data.name} onChange={v => setData(d => ({ ...d, name: v }))} useLabels={useLabels} />
      <Field label="Username" placeholder="@username" value={data.username} onChange={v => setData(d => ({ ...d, username: v }))} useLabels={useLabels} />
    </div>
  )
}

const INTERESTS = ['Design', 'Development', 'Motion', 'Typography']

function Step3({ data, setData }) {
  const toggleInterest = (interest) => {
    setData(d => ({
      ...d,
      interests: d.interests.includes(interest)
        ? d.interests.filter(i => i !== interest)
        : [...d.interests, interest]
    }))
  }

  return (
    <div>
      <h2 style={{ fontSize: '24px', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '6px' }}>What are you into?</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '28px' }}>Select all that apply</p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        {INTERESTS.map(interest => {
          const active = data.interests.includes(interest)
          return (
            <motion.button
              key={interest}
              onClick={() => toggleInterest(interest)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                padding: '20px 16px',
                background: active ? 'rgba(99,102,241,0.15)' : 'var(--bg-primary)',
                border: `2px solid ${active ? 'var(--accent-start)' : 'var(--border)'}`,
                borderRadius: '12px',
                color: active ? 'var(--accent-start)' : 'var(--text-secondary)',
                cursor: 'pointer',
                fontWeight: '700',
                fontSize: '15px',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                justifyContent: 'center',
              }}
            >
              {active && <span>✓</span>}
              {interest}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

function Step4({ data, personalize }) {
  const navigate = useNavigate()
  const name = personalize && data.name ? data.name.split(' ')[0] : null

  return (
    <div style={{ textAlign: 'center' }}>
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        style={{
          width: '80px', height: '80px', borderRadius: '50%',
          background: data.avatarColor,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '32px', fontWeight: '800', color: 'white',
          margin: '0 auto 24px',
        }}
      >
        {data.name ? data.name[0].toUpperCase() : '🎉'}
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{ fontSize: '28px', fontWeight: '900', color: 'var(--text-primary)', marginBottom: '12px' }}
      >
        {name ? `Welcome, ${name}!` : 'Welcome!'}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '15px' }}
      >
        {data.interests.length > 0
          ? `You're set up and ready to explore ${data.interests.join(', ')}.`
          : "You're all set. Let's start learning."}
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => navigate('/chapter/hierarchy')}
        style={{
          padding: '14px 32px',
          background: 'linear-gradient(135deg, var(--accent-start), var(--accent-end))',
          border: 'none',
          borderRadius: '10px',
          color: 'white',
          fontWeight: '800',
          fontSize: '16px',
          cursor: 'pointer',
          boxShadow: '0 8px 24px rgba(99,102,241,0.35)',
        }}
      >
        Start Learning →
      </motion.button>
    </div>
  )
}

export default function OnboardingFlow() {
  const [step, setStep] = useState(0)
  const [data, setData] = useState({
    email: '', password: '',
    name: '', username: '', avatarColor: '#6366f1',
    interests: [],
  })

  const [settings, setSettings] = useState({
    progressIndicator: true,
    skipOption: true,
    microAnimations: true,
    fieldGrouping: true,
    personalization: true,
  })

  const STEPS = 4
  const goodPatternsCount = Object.values(settings).filter(Boolean).length
  const emoji = EMOJIS[Math.min(goodPatternsCount, 4)]

  const toggles = [
    { id: 'progressIndicator', label: 'Progress indicator', description: 'Shows "Step 2 of 4" bar', value: settings.progressIndicator, onChange: v => setSettings(s => ({ ...s, progressIndicator: v })) },
    { id: 'skipOption', label: 'Skip option', description: 'Shows "Skip for now" link', value: settings.skipOption, onChange: v => setSettings(s => ({ ...s, skipOption: v })) },
    { id: 'microAnimations', label: 'Micro-animations', description: 'Slide transitions between steps', value: settings.microAnimations, onChange: v => setSettings(s => ({ ...s, microAnimations: v })) },
    { id: 'fieldGrouping', label: 'Field grouping', description: 'Labels above fields (vs inside)', value: settings.fieldGrouping, onChange: v => setSettings(s => ({ ...s, fieldGrouping: v })) },
    { id: 'personalization', label: 'Personalization', description: 'Uses your name on welcome screen', value: settings.personalization, onChange: v => setSettings(s => ({ ...s, personalization: v })) },
  ]

  const stepComponents = [
    <Step1 data={data} setData={setData} useLabels={settings.fieldGrouping} />,
    <Step2 data={data} setData={setData} useLabels={settings.fieldGrouping} />,
    <Step3 data={data} setData={setData} />,
    <Step4 data={data} personalize={settings.personalization} />,
  ]

  const variants = {
    enter: { x: 40, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: -40, opacity: 0 },
  }

  return (
    <div style={{ padding: '32px', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '900', color: 'var(--text-primary)', marginBottom: '6px' }}>Onboarding Flow</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Toggle the patterns on the right to see how they affect the experience. Then click through the steps.</p>
      </div>

      <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
        {/* Flow card */}
        <div style={{ flex: 1, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', padding: '32px', minWidth: 0 }}>
          {settings.progressIndicator && (
            <div style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Step {step + 1} of {STEPS}</span>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{Math.round(((step + 1) / STEPS) * 100)}%</span>
              </div>
              <div style={{ height: '4px', background: 'var(--border)', borderRadius: '2px', overflow: 'hidden' }}>
                <motion.div
                  animate={{ width: `${((step + 1) / STEPS) * 100}%` }}
                  style={{ height: '100%', background: 'linear-gradient(90deg, var(--accent-start), var(--accent-end))', borderRadius: '2px' }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </div>
          )}

          <StepDots current={step} total={STEPS} visible={settings.progressIndicator} />

          <div style={{ minHeight: '280px' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                variants={settings.microAnimations ? variants : {}}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.25, ease: 'easeInOut' }}
              >
                {stepComponents[step]}
              </motion.div>
            </AnimatePresence>
          </div>

          {step < STEPS - 1 && (
            <div style={{ marginTop: '28px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setStep(s => Math.min(s + 1, STEPS - 1))}
                style={{
                  width: '100%',
                  padding: '13px',
                  background: 'linear-gradient(135deg, var(--accent-start), var(--accent-end))',
                  border: 'none',
                  borderRadius: '10px',
                  color: 'white',
                  fontWeight: '800',
                  fontSize: '15px',
                  cursor: 'pointer',
                }}
              >
                Continue →
              </motion.button>
              {settings.skipOption && (
                <button
                  onClick={() => setStep(s => Math.min(s + 1, STEPS - 1))}
                  style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '13px', cursor: 'pointer', padding: '4px' }}
                >
                  Skip for now
                </button>
              )}
              {step > 0 && (
                <button
                  onClick={() => setStep(s => Math.max(s - 1, 0))}
                  style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '13px', cursor: 'pointer', padding: '4px' }}
                >
                  ← Back
                </button>
              )}
            </div>
          )}
        </div>

        {/* Toggle panel */}
        <TogglePanel toggles={toggles} title="UX Patterns" />
      </div>

      {/* Intuitiveness meter */}
      <motion.div
        style={{
          position: 'fixed',
          bottom: '24px',
          left: '290px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
          zIndex: 50,
        }}
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span style={{ fontSize: '24px' }}>{emoji}</span>
        <div>
          <p style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: '600' }}>INTUITIVENESS</p>
          <p style={{ fontSize: '13px', color: 'var(--text-primary)', fontWeight: '700' }}>
            {goodPatternsCount}/5 patterns on
          </p>
        </div>
      </motion.div>
    </div>
  )
}
