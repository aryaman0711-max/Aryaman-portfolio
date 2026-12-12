import { home, process } from '../data/content'
import { Reveal } from './Reveal'
import { SectionHeader } from './SectionHeader'

export function Process() {
  return (
    <section id="process" className="px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader {...home.sections.process} />

        <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {process.map((step, index) => (
            <Reveal as="li" key={step.number} delay={index * 0.06} className="h-full">
              <div className="group h-full rounded-3xl border border-hairline bg-paper-elevated p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/15 font-display text-[16px] font-semibold text-accent transition-transform duration-300 group-hover:scale-110">
                  {step.number}
                </span>
                <h3 className="mt-5 font-display text-2xl font-medium tracking-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-body">{step.detail}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
