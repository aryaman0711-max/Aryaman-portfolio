import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { Reveal } from './Reveal'

/** End-of-case-study prompt that keeps recruiters moving to the other project. */
export function NextProject({ currentId }: { currentId: string }) {
  const next = projects.find((p) => p.id !== currentId && p.href)
  if (!next?.href) return null

  return (
    <section aria-label="Next project" className="px-6 pb-4 pt-20 md:px-12">
      <Reveal className="mx-auto max-w-[1400px]">
        <Link
          to={next.href}
          data-cursor="link"
          className="group block rounded-[2rem] border border-hairline bg-paper-elevated p-8 transition-all duration-300 hover:border-accent/50 hover:shadow-[0_24px_50px_-28px_rgba(0,0,0,0.35)] md:p-12"
        >
          <p className="text-[14px] font-medium text-accent">Next project</p>
          <div className="mt-3 flex items-end justify-between gap-6">
            <div>
              <h2 className="font-display text-4xl font-medium tracking-tight text-ink md:text-5xl">{next.name}</h2>
              <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-body">{next.tagline}</p>
              <p className="mt-4 text-[15px] font-medium text-ink">{next.system.impact}</p>
            </div>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-hairline text-ink transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-paper-invert">
              <ArrowRight size={22} aria-hidden="true" />
            </span>
          </div>
        </Link>
      </Reveal>
    </section>
  )
}
