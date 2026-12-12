import { useMemo } from 'react'
import { sideNavSections } from '../../data/caseStudy'
import { useActiveSection } from '../../hooks/useActiveSection'

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/** Desktop: sticky vertical rail. Render inside the side-by-side content row. */
export function CaseSideNavDesktop() {
  const ids = useMemo(() => sideNavSections.map((s) => s.id), [])
  const active = useActiveSection(ids)

  return (
    <nav
      aria-label="Case study sections"
      className="sticky top-28 hidden max-h-[calc(100vh-8rem)] w-48 shrink-0 flex-col gap-1 overflow-y-auto pr-4 lg:flex"
    >
      {sideNavSections.map((section) => {
        const isActive = section.id === active
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => scrollTo(section.id)}
            className={`font-mono-label flex items-center gap-2 border-l py-1.5 pl-3 text-left text-[11px] transition-colors ${
              isActive ? 'border-accent text-ink' : 'border-hairline text-mute hover:text-body'
            }`}
          >
            {section.label}
          </button>
        )
      })}
    </nav>
  )
}

/** Mobile / tablet: sticky full-width horizontal scroller. Render outside the side-by-side row. */
export function CaseSideNavMobile() {
  const ids = useMemo(() => sideNavSections.map((s) => s.id), [])
  const active = useActiveSection(ids)

  return (
    <nav
      aria-label="Case study sections"
      className="sticky top-16 z-30 flex w-full gap-5 overflow-x-auto border-b border-hairline bg-paper/95 px-6 py-3 backdrop-blur-sm md:px-12 lg:hidden"
    >
      {sideNavSections.map((section) => {
        const isActive = section.id === active
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => scrollTo(section.id)}
            className={`font-mono-label shrink-0 whitespace-nowrap text-[11px] transition-colors ${
              isActive ? 'text-ink' : 'text-mute'
            }`}
          >
            {section.label}
          </button>
        )
      })}
    </nav>
  )
}
