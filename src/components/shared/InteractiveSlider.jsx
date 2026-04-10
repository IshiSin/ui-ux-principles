import { useRef } from 'react'

export default function InteractiveSlider({
  label,
  min = 0,
  max = 100,
  value,
  onChange,
  sweetSpotMin,
  sweetSpotMax,
  unit = '',
}) {
  const pct = ((value - min) / (max - min)) * 100
  const sweetStart = sweetSpotMin != null ? ((sweetSpotMin - min) / (max - min)) * 100 : null
  const sweetEnd = sweetSpotMax != null ? ((sweetSpotMax - min) / (max - min)) * 100 : null
  const inSweet = sweetSpotMin != null && value >= sweetSpotMin && value <= sweetSpotMax

  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
        <label style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '500' }}>
          {label}
        </label>
        <span style={{
          fontSize: '13px',
          fontWeight: '700',
          color: inSweet ? 'var(--success)' : 'var(--accent-start)',
          fontVariantNumeric: 'tabular-nums',
        }}>
          {typeof value === 'number' ? (Number.isInteger(value) ? value : value.toFixed(2)) : value}{unit}
          {inSweet && <span style={{ fontSize: '10px', marginLeft: '4px', opacity: 0.8 }}>sweet</span>}
        </span>
      </div>

      <div style={{ position: 'relative', paddingBottom: sweetSpotMin != null ? '18px' : '0' }}>
        {/* Sweet spot highlight */}
        {sweetStart != null && (
          <div style={{
            position: 'absolute',
            top: '0',
            left: `${sweetStart}%`,
            width: `${sweetEnd - sweetStart}%`,
            height: '6px',
            background: 'linear-gradient(90deg, rgba(34,197,94,0.3), rgba(34,197,94,0.5), rgba(34,197,94,0.3))',
            borderRadius: '3px',
            pointerEvents: 'none',
            zIndex: 1,
          }} />
        )}

        <input
          type="range"
          min={min}
          max={max}
          value={value}
          step={(max - min) > 10 ? 1 : 0.01}
          onChange={e => onChange(Number(e.target.value))}
          style={{
            width: '100%',
            position: 'relative',
            zIndex: 2,
          }}
        />

        {sweetStart != null && (
          <div style={{
            position: 'absolute',
            bottom: '0',
            left: `${(sweetStart + sweetEnd) / 2}%`,
            transform: 'translateX(-50%)',
            fontSize: '10px',
            color: 'var(--success)',
            fontWeight: '600',
            opacity: 0.8,
          }}>
            sweet spot
          </div>
        )}
      </div>
    </div>
  )
}
