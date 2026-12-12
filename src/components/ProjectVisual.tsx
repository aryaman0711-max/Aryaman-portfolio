interface ProjectVisualProps {
  palette: [string, string]
  variant: number
}

/**
 * Generated abstract placeholder for a project's cover image. Swap a project's
 * `image` field in `data/projects.ts` for a real screenshot and this stops
 * being rendered — nothing else needs to change.
 */
export function ProjectVisual({ palette, variant }: ProjectVisualProps) {
  const [base, accent] = palette
  const shape = variant % 4

  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <rect width="400" height="300" fill={base} />

      {shape === 0 && <circle cx="300" cy="60" r="170" fill={accent} opacity={0.9} />}

      {shape === 1 && (
        <>
          <polygon points="0,300 400,60 400,300" fill={accent} opacity={0.85} />
          {Array.from({ length: 6 }).map((_, i) => (
            <line
              key={i}
              x1={0}
              y1={40 + i * 44}
              x2={400}
              y2={40 + i * 44}
              stroke={base}
              strokeOpacity={0.15}
              strokeWidth={1}
            />
          ))}
        </>
      )}

      {shape === 2 &&
        [130, 95, 60, 25].map((r, i) => (
          <circle
            key={i}
            cx="120"
            cy="170"
            r={r}
            fill="none"
            stroke={accent}
            strokeWidth={i === 3 ? 40 : 1.5}
            opacity={i === 3 ? 0.9 : 0.5}
          />
        ))}

      {shape === 3 && (
        <>
          {Array.from({ length: 5 }).map((_, row) =>
            Array.from({ length: 7 }).map((_, col) => (
              <rect
                key={`${row}-${col}`}
                x={20 + col * 54}
                y={20 + row * 54}
                width={18}
                height={18}
                fill={accent}
                opacity={0.25 + ((row + col) % 3) * 0.25}
              />
            )),
          )}
        </>
      )}
    </svg>
  )
}
