import AnnotationOverlay from '../shared/AnnotationOverlay'
import GoodBadToggle from '../shared/GoodBadToggle'
import PrincipleTag from '../shared/PrincipleTag'

const annotations = [
  { id: 'bubbles', x: 3, y: 10, width: 94, height: 50, title: 'Message Bubbles', description: 'Sent messages right-aligned (green), received left-aligned (white). Proximity and alignment create immediate L-R scanning pattern.' },
  { id: 'ticks', x: 60, y: 68, width: 30, height: 15, title: 'Delivery Ticks', description: '✓ sent, ✓✓ delivered, ✓✓ blue = read. Three states, one tiny icon. Visual feedback at its most economical.' },
  { id: 'input', x: 3, y: 82, width: 94, height: 15, title: 'Input Bar', description: 'Always visible, always ready. The persistent input bar removes the need to search for where to type, proximity to content helps.' },
]

function WhatsAppMock() {
  const messages = [
    { text: 'Hey! Did you check out that new UX principles site?', sent: false, time: '10:31', avatar: '😊' },
    { text: 'Yes! The hierarchy chapter is amazing 🎨', sent: true, time: '10:33', ticks: '✓✓' },
    { text: 'The white space slider is so satisfying lol', sent: false, time: '10:34', avatar: '😊' },
    { text: 'I know right? Also the contrast WCAG checker is super useful', sent: true, time: '10:35', ticks: '✓✓', read: true },
  ]

  return (
    <div style={{ background: '#0a1014', borderRadius: 'var(--radius-lg)', overflow: 'hidden', maxWidth: '380px' }}>
      {/* Header */}
      <div style={{ background: '#1f2c34', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#25d366', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>😊</div>
        <div>
          <p style={{ fontSize: '15px', fontWeight: '600', color: '#e9edef' }}>Rohan</p>
          <p style={{ fontSize: '12px', color: '#8696a0' }}>online</p>
        </div>
      </div>

      {/* Messages */}
      <div style={{ background: '#0b141a', backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'200\' height=\'200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3C/svg%3E")', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px', minHeight: '200px' }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: msg.sent ? 'flex-end' : 'flex-start', alignItems: 'flex-end', gap: '8px' }}>
            {!msg.sent && <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#25d366', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', flexShrink: 0 }}>{msg.avatar}</div>}
            <div style={{
              maxWidth: '75%',
              padding: '8px 12px',
              borderRadius: msg.sent ? '12px 2px 12px 12px' : '2px 12px 12px 12px',
              background: msg.sent ? '#005c4b' : '#202c33',
              position: 'relative',
            }}>
              <p style={{ fontSize: '14px', color: '#e9edef', lineHeight: 1.4 }}>{msg.text}</p>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '4px', alignItems: 'center', marginTop: '2px' }}>
                <span style={{ fontSize: '11px', color: '#8696a0' }}>{msg.time}</span>
                {msg.sent && <span style={{ fontSize: '12px', color: msg.read ? '#53bdeb' : '#8696a0' }}>{msg.ticks}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Input bar */}
      <div style={{ background: '#1f2c34', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{ flex: 1, background: '#2a3942', borderRadius: '24px', padding: '10px 16px' }}>
          <span style={{ fontSize: '14px', color: '#8696a0' }}>Message</span>
        </div>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#00a884', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          🎤
        </div>
      </div>
    </div>
  )
}

export default function WhatsApp() {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '60px 36px 100px' }}>
      <div style={{ textAlign: 'center', marginBottom: '64px' }}>
        <p style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '0.1em', color: 'var(--accent-start)', textTransform: 'uppercase', marginBottom: '12px' }}>Case Study</p>
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: '900', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '16px' }}>WhatsApp</h1>
        <p style={{ fontSize: '20px', color: 'var(--text-secondary)', maxWidth: '560px', margin: '0 auto', lineHeight: 1.5 }}>
          "Two billion users, one conversation pattern."
        </p>
      </div>

      <div style={{ marginBottom: '48px', display: 'flex', justifyContent: 'center' }}>
        <AnnotationOverlay annotations={annotations}>
          <WhatsAppMock />
        </AnnotationOverlay>
      </div>

      <div style={{ marginBottom: '64px' }}>
        <p style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.12em', color: 'var(--accent-start)', textTransform: 'uppercase', marginBottom: '16px' }}>What If Bad</p>
        <GoodBadToggle
          bad={
            <div style={{ padding: '16px' }}>
              <div style={{ background: '#0b141a', borderRadius: '8px', padding: '28px' }}>
                {['You: Hey! 10:31 AM', 'Rohan: Yes amazing! 10:33 AM', 'You: love it 10:35 AM ✓✓'].map((msg, i) => (
                  <div key={i} style={{ fontSize: '13px', color: '#e9edef', padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>{msg}</div>
                ))}
              </div>
            </div>
          }
          good={<div style={{ padding: '16px', display: 'flex', justifyContent: 'center' }}><WhatsAppMock /></div>}
          badLabel="Text Log"
          goodLabel="Visual Chat"
        />
      </div>

      <div>
        <p style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.12em', color: 'var(--accent-start)', textTransform: 'uppercase', marginBottom: '12px' }}>Principles at work</p>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {['alignment', 'proximity', 'feedback', 'color'].map(p => <PrincipleTag key={p} principle={p} />)}
        </div>
      </div>
    </div>
  )
}
