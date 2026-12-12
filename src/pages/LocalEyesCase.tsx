import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { KineticHeading } from '../components/KineticHeading'
import { Magnetic } from '../components/Magnetic'
import { NextProject } from '../components/NextProject'
import { Reveal } from '../components/Reveal'
import { ThemeToggle } from '../components/ThemeToggle'
import { localEyesMeta, localEyesSlides } from '../data/localeyes'

export function LocalEyesCase() {
  return (
    <div className="min-h-screen bg-paper text-body">
      <header className="sticky top-0 z-40 border-b border-hairline bg-paper/90 px-6 py-5 backdrop-blur-md md:px-12">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between">
          <Magnetic strength={0.3} className="inline-block">
            <Link
              to="/#work"
              data-cursor="link"
              className="font-mono-label flex items-center gap-2 text-[12px] text-body transition-colors hover:text-ink"
            >
              <ArrowLeft size={15} />
              Back to portfolio
            </Link>
          </Magnetic>
          <div className="flex items-center gap-5">
            <span className="font-mono-label hidden text-[12px] text-mute md:inline">
              LocalEyes
            </span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Hero */}
      <div className="border-b border-hairline px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <p className="font-mono-label mb-6 text-[12px] text-mute">
              {localEyesMeta.eyebrow}
            </p>
          </Reveal>
          <KineticHeading
            as="h1"
            text={localEyesMeta.title}
            className="font-display text-5xl tracking-tight text-ink md:text-7xl"
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-body">
              {localEyesMeta.description}
            </p>
          </Reveal>

          <Reveal
            delay={0.15}
            className="mt-10 grid grid-cols-2 gap-6 border-t border-hairline pt-8 md:grid-cols-4"
          >
            {localEyesMeta.meta.map((m) => (
              <div key={m.label}>
                <p className="font-mono-label text-[10.5px] text-mute">{m.label}</p>
                <p className="mt-1 text-[15px] text-ink">{m.value}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      {/* Slide deck — full case study, scrollable */}
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 py-16 md:px-12 md:py-24">
        {localEyesSlides.map((slide, i) => (
          <Reveal key={slide.number} delay={Math.min(i, 6) * 0.03}>
            <figure className="overflow-hidden border border-hairline bg-paper-elevated">
              <img
                src={slide.src}
                alt={slide.alt}
                loading={i < 2 ? 'eager' : 'lazy'}
                className="block w-full"
              />
              <figcaption className="font-mono-label border-t border-hairline px-4 py-2 text-[11px] text-mute">
                {slide.number} / {String(localEyesSlides.length).padStart(2, '0')}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      <NextProject currentId="localeyes" />

      {/* Closing */}
      <div className="bg-ink-invert px-6 py-24 text-paper-invert md:px-12 md:py-32">
        <Reveal className="mx-auto max-w-[1400px]">
          <h2 className="max-w-3xl font-display text-4xl leading-[1.1] tracking-tight md:text-6xl">
            Built 0 → 1, scaled to 25,000+ users.
          </h2>
          <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-body-invert">
            As founding product designer, I shaped LocalEyes from first concept to a platform
            with 2,500+ daily actives — driven by trust-first features like Community Watch
            and personalized local feeds.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-hairline-invert pt-8">
            <span className="font-mono-label text-[12px] text-body-invert">
              Product Designer · LocalEyes · 2021 — 2022
            </span>
            <Magnetic strength={0.3} className="inline-block">
              <Link
                to="/#work"
                data-cursor="link"
                className="font-mono-label text-[12px] text-paper-invert underline underline-offset-4 transition-opacity hover:opacity-70"
              >
                Back to all work
              </Link>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
