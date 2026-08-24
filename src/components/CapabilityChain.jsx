// A quiet, technical "capability chain" graphic for the Services hero —
// deliberately restrained compared to the Home hero artwork per the brief:
// faint nodes and connecting lines, no glow, no photography.
const STAGES = ["AI", "Software", "Cloud", "Security", "Network", "Resilience"]

export default function CapabilityChain() {
  const stepY = 60
  const startY = 30
  return (
    <div className="cap-chain" aria-hidden="true">
      <svg viewBox="0 0 260 400" width="100%" height="100%">
        {STAGES.map((_, i) => {
          if (i === STAGES.length - 1) return null
          const y1 = startY + i * stepY
          const y2 = startY + (i + 1) * stepY
          return (
            <line
              key={i}
              x1="40" y1={y1} x2="40" y2={y2}
              className="cap-chain-line"
              style={{ animationDelay: `${i * 0.25}s` }}
            />
          )
        })}
        {STAGES.map((label, i) => {
          const y = startY + i * stepY
          return (
            <g key={label}>
              <circle cx="40" cy={y} r="6" className="cap-chain-node" />
              <text x="58" y={y + 4} className="cap-chain-label">{label}</text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
