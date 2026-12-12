import { TrendingUp } from 'lucide-react'
import type { SystemProfile } from '../data/projects'

const fields: Array<{ key: 'problem' | 'system' | 'role' | 'solution'; label: string }> = [
  { key: 'problem', label: 'The problem' },
  { key: 'system', label: 'What I built' },
  { key: 'role', label: 'My role' },
  { key: 'solution', label: 'My approach' },
]

interface SystemSpecProps {
  system: SystemProfile
  /** Two-column layout for wider/featured cards. */
  wide?: boolean
}

/** At-a-glance project summary. Results come first — they're what a hiring manager scans for. */
export function SystemSpec({ system, wide = false }: SystemSpecProps) {
  const results = system.impact.split('·').map((r) => r.trim()).filter(Boolean)

  return (
    <div className="mt-6 overflow-hidden rounded-3xl border border-hairline bg-paper-elevated">
      <div className="flex flex-col gap-3 border-b border-hairline bg-accent-soft/60 p-6 md:flex-row md:items-center md:gap-6 md:px-8">
        <p className="flex shrink-0 items-center gap-2 text-[14px] font-medium text-accent">
          <TrendingUp size={16} aria-hidden="true" />
          What changed
        </p>
        <ul className="flex flex-wrap gap-2.5">
          {results.map((r) => (
            <li
              key={r}
              className="rounded-full bg-paper px-4 py-2 text-[15px] font-semibold text-ink shadow-sm"
            >
              {r}
            </li>
          ))}
        </ul>
      </div>

      <dl className={`grid grid-cols-1 gap-x-10 gap-y-6 p-6 md:p-8 ${wide ? 'sm:grid-cols-2' : ''}`}>
        {fields.map(({ key, label }) => (
          <div key={key}>
            <dt className="text-[13px] font-medium text-mute">{label}</dt>
            <dd className="mt-1.5 text-[15px] leading-relaxed text-body">{system[key]}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
