import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { home } from '../data/content'
import { CountUp } from './CountUp'
import { Reveal } from './Reveal'

/** Headline results, right under the hero. Each tile links to the work behind the number. */
export function ImpactStats() {
  return (
    <section aria-label="Results at a glance" className="px-6 pb-4 pt-2 md:px-12">
      <div className="mx-auto max-w-[1400px]">
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {home.stats.map((stat, index) => {
            const tile = (
              <>
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="absolute right-5 top-5 text-mute transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
                <p className="font-display text-5xl font-medium tracking-tight text-ink md:text-6xl">
                  <CountUp to={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-[16px] font-medium text-ink">{stat.label}</p>
                <p className="mt-1 text-[14px] text-body">{stat.context}</p>
              </>
            )
            const cls =
              'group relative block h-full rounded-3xl border border-hairline bg-paper-elevated p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_24px_50px_-28px_rgba(0,0,0,0.35)] md:p-7'
            return (
              <Reveal as="li" key={stat.label} delay={index * 0.07} className="h-full">
                {stat.href.startsWith('/') ? (
                  <Link to={stat.href} data-cursor="link" className={cls}>
                    {tile}
                  </Link>
                ) : (
                  <a href={stat.href} data-cursor="link" className={cls}>
                    {tile}
                  </a>
                )}
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
