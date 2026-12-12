import { Briefcase, MapPin, Sparkles } from 'lucide-react'
import { profile } from '../data/content'
import { KineticHeading } from './KineticHeading'
import { Reveal } from './Reveal'

const facts = [
  { icon: MapPin, text: `Based in ${profile.location}` },
  { icon: Briefcase, text: 'Product Designer at Celebal Technologies' },
  { icon: Sparkles, text: '4+ years in enterprise & AI-driven products' },
]

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-paper-elevated/60 px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-14 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-5 lg:col-span-4">
          <div className="relative mx-auto w-full max-w-[22rem] md:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rotate-3 rounded-[2.25rem] bg-accent/20"
            />
            <figure className="relative -rotate-2 overflow-hidden rounded-[2rem] border border-hairline bg-[#f7f1e6] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.4)] transition-transform duration-500 hover:rotate-0">
              <img
                src="/hero-portrait-light.png"
                alt={`Hand-drawn sketch of ${profile.name}, sitting and looking off to the side`}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </figure>
            <span
              aria-hidden="true"
              className="absolute -bottom-5 -right-2 rotate-[-6deg] rounded-full bg-accent px-5 py-1.5 font-hand text-[26px] leading-none text-paper-invert shadow-lg md:-right-5"
            >
              hi again! 👋
            </span>
          </div>
        </Reveal>

        <div className="flex flex-col gap-8 md:col-span-7 lg:col-span-7 lg:col-start-6">
          <Reveal>
            <p className="font-hand text-[32px] leading-none text-accent">A little about me</p>
          </Reveal>

          <KineticHeading
            as="p"
            text="I believe the best products make complexity disappear — not by hiding it, but by designing it into something people can trust."
            className="font-display text-3xl font-medium leading-[1.15] tracking-tight text-ink md:text-4xl lg:text-5xl"
          />

          <Reveal delay={0.1} className="flex flex-col gap-8">
            <p className="max-w-2xl text-[17px] leading-relaxed text-body">
              I specialize in simplifying complex data workflows into intuitive,
              scalable products that enable faster and more informed
              decision-making. I approach design through user understanding,
              structured thinking, and deliberate trade-offs — partnering with
              cross-functional teams to define problems, drive solutions, and
              ship impactful product experiences.
            </p>

            <ul className="flex flex-wrap gap-3">
              {facts.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="inline-flex items-center gap-2 rounded-full border border-hairline bg-paper px-4 py-2 text-[14px] text-ink"
                >
                  <Icon size={15} className="text-accent" aria-hidden="true" />
                  {text}
                </li>
              ))}
              <li className="inline-flex items-center gap-2 rounded-full border border-fresh/40 bg-fresh/10 px-4 py-2 text-[14px] font-medium text-ink">
                <span className="h-2 w-2 rounded-full bg-fresh" aria-hidden="true" />
                {profile.availability}
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
