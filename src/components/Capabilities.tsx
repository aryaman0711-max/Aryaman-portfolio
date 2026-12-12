import { LayoutGrid, Palette, Search, Sparkles, type LucideIcon } from 'lucide-react'
import { capabilities, home } from '../data/content'
import { Reveal } from './Reveal'
import { SectionHeader } from './SectionHeader'

// Icons are matched by position so new categories added in the CMS still get one.
const icons: LucideIcon[] = [Palette, Search, Sparkles, LayoutGrid]

export function Capabilities() {
  return (
    <section id="skills" className="px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader {...home.sections.skills} />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {capabilities.map((group, index) => {
            const Icon = icons[index % icons.length]
            return (
              <Reveal key={group.category} delay={index * 0.05}>
                <article className="group h-full rounded-3xl border border-hairline bg-paper-elevated p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_24px_50px_-28px_rgba(0,0,0,0.35)] md:p-8">
                  <div className="mb-6 flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent transition-transform duration-300 group-hover:-rotate-6">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-2xl font-medium tracking-tight text-ink">
                      {group.category}
                    </h3>
                  </div>
                  <ul className="flex flex-wrap gap-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-hairline bg-paper px-4 py-2 text-[14.5px] text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
