import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import useProgress from '../store/useProgress'

const nodes = [
  { id: 'hierarchy', label: 'Visual Hierarchy', slug: 'hierarchy', x: 400, y: 300, r: 50, tagline: 'What to look at first' },
  { id: 'contrast', label: 'Contrast', slug: 'contrast', x: 620, y: 180, r: 38, tagline: 'Visible vs invisible' },
  { id: 'alignment', label: 'Alignment', slug: 'alignment', x: 160, y: 200, r: 38, tagline: 'Invisible grid order' },
  { id: 'proximity', label: 'Proximity', slug: 'proximity', x: 120, y: 380, r: 36, tagline: 'Close = related' },
  { id: 'repetition', label: 'Repetition', slug: 'repetition', x: 300, y: 500, r: 36, tagline: 'Consistency builds trust' },
  { id: 'whitespace', label: 'White Space', slug: 'whitespace', x: 250, y: 180, r: 38, tagline: 'Breathing room' },
  { id: 'color', label: 'Color Theory', slug: 'color', x: 580, y: 420, r: 38, tagline: 'Emotion before words' },
  { id: 'typography', label: 'Typography', slug: 'typography', x: 500, y: 510, r: 38, tagline: 'Invisible architecture' },
  { id: 'feedback', label: 'Visual Feedback', slug: 'feedback', x: 680, y: 320, r: 36, tagline: 'Action → reaction' },
  { id: 'gestalt', label: 'Gestalt', slug: 'gestalt', x: 350, y: 440, r: 36, tagline: 'Whole > sum of parts' },
]

const edges = [
  ['hierarchy', 'contrast'],
  ['hierarchy', 'color'],
  ['hierarchy', 'whitespace'],
  ['hierarchy', 'typography'],
  ['hierarchy', 'feedback'],
  ['contrast', 'color'],
  ['contrast', 'typography'],
  ['alignment', 'proximity'],
  ['alignment', 'gestalt'],
  ['alignment', 'whitespace'],
  ['proximity', 'gestalt'],
  ['proximity', 'whitespace'],
  ['repetition', 'gestalt'],
  ['repetition', 'typography'],
]

function getNodeById(id) {
  return nodes.find(n => n.id === id)
}

function getConnectedIds(id) {
  return edges
    .filter(([a, b]) => a === id || b === id)
    .map(([a, b]) => (a === id ? b : a))
}

function getEdgeConnected(id) {
  return edges.filter(([a, b]) => a === id || b === id)
}

export default function PrincipleMapPage() {
  const navigate = useNavigate()
  const { markVisited, isVisited } = useProgress()
  const [hoveredId, setHoveredId] = useState(null)
  const [tooltip, setTooltip] = useState(null)
  const [animated, setAnimated] = useState(false)
  const svgRef = useRef(null)

  useEffect(() => {
    markVisited('map')
    setTimeout(() => setAnimated(true), 100)
  }, [markVisited])

  const connectedToHovered = hoveredId ? getConnectedIds(hoveredId) : []
  const hoveredEdges = hoveredId ? getEdgeConnected(hoveredId) : []

  const totalLength = 200

  return (
    <div style={{ padding: '32px', maxWidth: '100%', margin: '0 auto' }}>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '900', color: 'var(--text-primary)', marginBottom: '8px' }}>Principle Map</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
          Hover nodes to see connections. Click to navigate to that chapter.
        </p>
      </div>

      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: '800px',
        height: '600px',
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-xl)',
        border: '1px solid var(--border)',
        overflow: 'hidden',
      }}>
        {/* SVG lines */}
        <svg
          ref={svgRef}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
          viewBox="0 0 800 600"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--accent-start)" stopOpacity="0.4" />
              <stop offset="100%" stopColor="var(--accent-end)" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          {edges.map(([aId, bId], i) => {
            const a = getNodeById(aId)
            const b = getNodeById(bId)
            if (!a || !b) return null

            const isHighlighted = hoveredId && (aId === hoveredId || bId === hoveredId)
            const isDimmed = hoveredId && !isHighlighted

            return (
              <motion.line
                key={`${aId}-${bId}`}
                x1={a.x} y1={a.y}
                x2={b.x} y2={b.y}
                stroke={isHighlighted ? 'var(--accent-start)' : 'url(#lineGrad)'}
                strokeWidth={isHighlighted ? 2.5 : 1.5}
                strokeOpacity={isDimmed ? 0.1 : isHighlighted ? 0.9 : 0.3}
                strokeDasharray={totalLength}
                initial={{ strokeDashoffset: totalLength }}
                animate={{ strokeDashoffset: animated ? 0 : totalLength, strokeOpacity: isDimmed ? 0.1 : isHighlighted ? 0.9 : 0.3 }}
                transition={{ duration: 1, delay: i * 0.06, ease: 'easeOut' }}
              />
            )
          })}
        </svg>

        {/* Nodes */}
        {nodes.map((node, i) => {
          const isHovered = hoveredId === node.id
          const isConnected = connectedToHovered.includes(node.id)
          const isDimmed = hoveredId && !isHovered && !isConnected
          const isVisitedNode = isVisited(node.id)

          return (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{
                opacity: isDimmed ? 0.3 : 1,
                scale: isHovered ? 1.15 : 1,
                y: [0, -4, 0],
              }}
              transition={{
                opacity: { duration: 0.2 },
                scale: { duration: 0.2 },
                y: {
                  duration: 2.5 + i * 0.3,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut',
                  delay: i * 0.2,
                },
                default: { delay: i * 0.05 + 0.3, duration: 0.4, ease: 'easeOut' },
              }}
              onHoverStart={() => setHoveredId(node.id)}
              onHoverEnd={() => { setHoveredId(null); setTooltip(null) }}
              onClick={() => navigate(`/chapter/${node.slug}`)}
              style={{
                position: 'absolute',
                left: node.x,
                top: node.y,
                transform: 'translate(-50%, -50%)',
                width: node.r * 2,
                height: node.r * 2,
                borderRadius: '50%',
                background: isHovered
                  ? 'linear-gradient(135deg, var(--accent-start), var(--accent-end))'
                  : isConnected
                  ? 'rgba(99,102,241,0.3)'
                  : isVisitedNode
                  ? 'rgba(99,102,241,0.15)'
                  : 'var(--bg-primary)',
                border: `2px solid ${isHovered ? 'var(--accent-end)' : isConnected ? 'var(--accent-start)' : 'var(--border)'}`,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: isHovered ? '0 0 24px rgba(99,102,241,0.5)' : 'none',
                transition: 'background 0.2s, border-color 0.2s, box-shadow 0.2s',
                zIndex: isHovered ? 10 : 1,
              }}
            >
              <div style={{ textAlign: 'center', padding: '4px' }}>
                <p style={{
                  fontSize: node.r > 44 ? '12px' : '10px',
                  fontWeight: '700',
                  color: isHovered ? 'white' : 'var(--text-primary)',
                  lineHeight: 1.2,
                }}>
                  {node.label}
                </p>
                {isVisitedNode && !isHovered && (
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--success)', margin: '3px auto 0' }} />
                )}
              </div>
            </motion.div>
          )
        })}

        {/* Hover tooltip */}
        <AnimatePresence>
          {hoveredId && (() => {
            const node = getNodeById(hoveredId)
            if (!node) return null
            const connected = getConnectedIds(hoveredId)
            return (
              <motion.div
                key={hoveredId}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                style={{
                  position: 'absolute',
                  bottom: '24px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--accent-start)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '16px 20px',
                  zIndex: 20,
                  minWidth: '240px',
                  textAlign: 'center',
                  pointerEvents: 'none',
                }}
              >
                <p style={{ fontSize: '15px', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '4px' }}>{node.label}</p>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px' }}>{node.tagline}</p>
                <p style={{ fontSize: '11px', color: 'var(--accent-start)' }}>
                  Connected to: {connected.map(id => nodes.find(n => n.id === id)?.label).join(', ')}
                </p>
                <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '4px' }}>Click to open chapter →</p>
              </motion.div>
            )
          })()}
        </AnimatePresence>
      </div>

      {/* Legend */}
      <div style={{ marginTop: '20px', display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        {[
          { color: 'linear-gradient(135deg, var(--accent-start), var(--accent-end))', label: 'Hovered node' },
          { color: 'rgba(99,102,241,0.3)', border: 'var(--accent-start)', label: 'Connected node' },
          { color: 'var(--bg-primary)', border: 'var(--border)', label: 'Unvisited' },
          { dot: 'var(--success)', label: 'Visited' },
        ].map(item => (
          <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {item.dot ? (
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.dot }} />
            ) : (
              <div style={{ width: '14px', height: '14px', borderRadius: '50%', background: item.color, border: item.border ? `2px solid ${item.border}` : 'none' }} />
            )}
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
