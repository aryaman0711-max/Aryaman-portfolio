import { Award } from 'lucide-react'
import { certificates, home } from '../data/content'
import { Reveal } from './Reveal'
import { SectionHeader } from './SectionHeader'

export function Certificates() {
  return (
    <section id="certificates" className="bg-paper-elevated/60 px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader {...home.sections.certificates} />

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, index) => (
            <Reveal as="li" key={cert.title} delay={index * 0.05} className="h-full">
              <article className="flex h-full gap-4 rounded-3xl border border-hairline bg-paper p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                  <Award size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-medium leading-snug tracking-tight text-ink">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] text-body">
                    {cert.issuer} <span aria-hidden="true">·</span> {cert.year}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
