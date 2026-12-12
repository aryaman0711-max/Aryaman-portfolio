import { Mail } from 'lucide-react'
import { home, profile, social } from '../data/content'
import { CopyEmailButton } from './CopyEmailButton'
import { ContactForm } from './ContactForm'
import { KineticHeading } from './KineticHeading'
import { Magnetic } from './Magnetic'
import { Reveal } from './Reveal'

export function Contact() {
  return (
    <section
      id="contact"
      className="bg-ink-invert px-6 py-20 text-paper-invert md:px-12 md:py-28"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="mb-6 flex items-center gap-3 text-[14px] font-medium text-body-invert">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fresh opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-fresh" />
              </span>
              {home.sections.contact.eyebrow}
            </p>
          </Reveal>
          <KineticHeading
            text={home.sections.contact.title}
            className="max-w-xl font-display text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl"
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-body-invert">
              {home.sections.contact.intro}
            </p>
            <p className="mt-5 -rotate-2 font-hand text-[34px] leading-none text-accent-invert">
              — {profile.name.split(' ')[0]}
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-12">
            <div className="max-w-md rounded-3xl border border-hairline-invert bg-paper-invert/[0.04] p-6">
              <p className="flex items-center gap-2 text-[14px] font-medium text-body-invert">
                <Mail className="h-4 w-4" />
                Prefer email?
              </p>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
                target="_blank"
                rel="noreferrer"
                data-cursor="link"
                aria-label={`Email ${profile.email} in Gmail (opens in a new tab)`}
                className="mt-3 inline-block font-display text-xl tracking-tight transition-colors [overflow-wrap:anywhere] hover:text-accent-invert md:text-2xl"
              >
                {profile.email.split("@")[0]}
                <wbr />@{profile.email.split("@")[1]}
              </a>
              <p className="mt-3 text-[15px] leading-relaxed text-body-invert">{profile.emailNote}</p>
              <CopyEmailButton className="mt-5 inline-flex items-center gap-2 rounded-full border border-hairline-invert px-4 py-2 text-[14px] font-medium text-paper-invert transition-colors hover:border-accent-invert" />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-7">
          <ContactForm />
        </Reveal>

        <Reveal
          delay={0.2}
          className="flex flex-wrap items-center gap-3 border-t border-hairline-invert pt-8 lg:col-span-12"
        >
          {social.map((link) => (
            <Magnetic key={link.label} strength={0.2} className="inline-block">
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                data-cursor="link"
                className="inline-flex items-center gap-1.5 rounded-full border border-hairline-invert px-5 py-2.5 text-[14px] font-medium text-body-invert transition-colors hover:border-accent-invert hover:text-paper-invert"
              >
                {link.label}
              </a>
            </Magnetic>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
