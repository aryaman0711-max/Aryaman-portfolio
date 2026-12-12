import { KineticHeading } from './KineticHeading'
import { Reveal } from './Reveal'

interface SectionHeaderProps {
  /** Short friendly kicker above the title, e.g. "Selected work". */
  eyebrow: string
  title: string
  /** One conversational sentence that sets up the section. */
  intro?: string
  className?: string
}

/** Shared section opener: kicker, heading and an optional one-line intro. */
export function SectionHeader({ eyebrow, title, intro, className = '' }: SectionHeaderProps) {
  return (
    <div className={`mb-12 max-w-2xl md:mb-16 ${className}`}>
      <Reveal>
        <p className="mb-4 flex items-center gap-3 text-[14px] font-medium text-accent">
          <span aria-hidden="true" className="h-px w-8 bg-accent/60" />
          {eyebrow}
        </p>
      </Reveal>
      <KineticHeading
        text={title}
        className="font-display text-4xl font-medium leading-[1.05] tracking-tight text-ink md:text-5xl"
      />
      {intro && (
        <Reveal delay={0.1}>
          <p className="mt-5 text-[17px] leading-relaxed text-body">{intro}</p>
        </Reveal>
      )}
    </div>
  )
}
