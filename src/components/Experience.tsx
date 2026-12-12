import { experience, home } from '../data/content'
import { Reveal } from './Reveal'
import { SectionHeader } from './SectionHeader'

/** "Product Designer, Acme" → title + company, split on the last comma. */
function splitRole(role: string): { title: string; company?: string } {
  const at = role.lastIndexOf(', ')
  return at === -1 ? { title: role } : { title: role.slice(0, at), company: role.slice(at + 2) }
}

export function Experience() {
  return (
    <section id="experience" className="bg-paper-elevated/60 px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader {...home.sections.experience} />

        <ol className="relative flex flex-col gap-6 md:gap-8">
          <span
            aria-hidden="true"
            className="absolute bottom-3 left-[7px] top-3 w-px bg-gradient-to-b from-accent/60 via-hairline to-transparent"
          />
          {experience.map((entry, index) => {
            const { title, company } = splitRole(entry.role)
            const current = /present/i.test(entry.period)
            return (
              <Reveal as="li" key={entry.period} delay={index * 0.05} className="relative pl-10 md:pl-14">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-8 h-[15px] w-[15px] rounded-full border-[3px] border-paper-elevated ${
                    current ? 'bg-accent ring-4 ring-accent/20' : 'bg-mute'
                  }`}
                />
                <article className="rounded-3xl border border-hairline bg-paper p-6 transition-shadow duration-300 hover:shadow-[0_24px_50px_-30px_rgba(0,0,0,0.35)] md:p-8">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-accent-soft px-3 py-1 text-[13px] font-medium text-accent">
                      {entry.period}
                    </span>
                    {current && (
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-fresh">
                        <span className="h-1.5 w-1.5 rounded-full bg-fresh" aria-hidden="true" />
                        Current role
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-medium tracking-tight text-ink md:text-[28px]">
                    {title}
                  </h3>
                  {company && <p className="mt-1 text-[16px] font-medium text-accent">{company}</p>}
                  {entry.highlights.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {entry.highlights.map((h) => (
                        <li
                          key={h}
                          className="rounded-full border border-accent/25 bg-accent-soft px-3.5 py-1.5 text-[14px] font-medium text-accent"
                        >
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="mt-5 max-w-3xl text-[16px] leading-relaxed text-body">{entry.detail}</p>
                </article>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
