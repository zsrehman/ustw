const NODES = [
  { x: 90, y: 90, label: "AI" },
  { x: 310, y: 60, label: "CLOUD" },
  { x: 400, y: 200, label: "SECURITY" },
  { x: 330, y: 340, label: "NETWORK" },
  { x: 130, y: 360, label: "SOFTWARE" },
  { x: 40, y: 220, label: "RECOVERY" },
]

const CX = 220
const CY = 210

export default function NetworkDiagram() {
  return (
    <div className="net-wrap">
      <svg viewBox="0 0 440 440" role="img" aria-label="Diagram of technology capabilities converging into business outcomes">
        <circle cx={CX} cy={CY} r="150" className="net-node-ring" />
        <circle cx={CX} cy={CY} r="100" className="net-node-ring" />
        {NODES.map((n, i) => (
          <line
            key={i}
            x1={n.x} y1={n.y} x2={CX} y2={CY}
            className="net-line"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
        <circle cx={CX} cy={CY} r="16" className="net-pulse" />
        <circle cx={CX} cy={CY} r="22" className="net-node core" />
        <text x={CX} y={CY + 42} textAnchor="middle" className="net-label core-label">OUTCOMES</text>
        {NODES.map((n, i) => (
          <g key={i}>
            <circle cx={n.x} cy={n.y} r="13" className="net-node" />
            <text x={n.x} y={n.y - 20} textAnchor="middle" className="net-label">{n.label}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}
