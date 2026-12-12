import { useMemo } from 'react'
import { useReducedMotion } from 'framer-motion'

interface SystemGridProps {
  className?: string
  /** Number of pulsing nodes scattered across the grid. */
  nodeCount?: number
}

interface Node {
  x: number
  y: number
  delay: number
}

/**
 * Subtle animated data-grid: a fine coordinate grid with a handful of
 * pulsing nodes joined by connector lines that "flow" (animated dash
 * offset). Purely decorative/aria-hidden — sits behind foreground content.
 */
export function SystemGrid({ className = '', nodeCount = 7 }: SystemGridProps) {
  const shouldReduceMotion = useReducedMotion()

  const nodes = useMemo<Node[]>(() => {
    // Deterministic pseudo-scatter so the layout is stable across renders.
    const seeds = Array.from({ length: nodeCount }, (_, i) => i)
    return seeds.map((i) => {
      const x = 60 + ((i * 137) % 880)
      const y = 40 + ((i * 219) % 520)
      return { x, y, delay: (i % 5) * 0.4 }
    })
  }, [nodeCount])

  const connections = useMemo(() => {
    const pairs: Array<[Node, Node]> = []
    for (let i = 0; i < nodes.length - 1; i += 1) {
      pairs.push([nodes[i], nodes[i + 1]])
    }
    return pairs
  }, [nodes])

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div className="absolute inset-0 bg-grid opacity-70" />
      <svg
        viewBox="0 0 1000 600"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        {connections.map(([a, b], i) => (
          <line
            key={i}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="var(--color-accent)"
            strokeOpacity={0.18}
            strokeWidth={1}
            className={shouldReduceMotion ? undefined : 'animate-dash-flow'}
          />
        ))}
        {nodes.map((node, i) => (
          <g key={i}>
            <circle cx={node.x} cy={node.y} r={2.5} fill="var(--color-accent)" opacity={0.5} />
            {!shouldReduceMotion && (
              <circle
                cx={node.x}
                cy={node.y}
                r={2.5}
                fill="var(--color-accent)"
                className="animate-pulse-node"
                style={{ animationDelay: `${node.delay}s` }}
              />
            )}
          </g>
        ))}
      </svg>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-paper" />
    </div>
  )
}
