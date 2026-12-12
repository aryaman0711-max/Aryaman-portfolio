import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { CaseImage } from '../components/case-study/CaseImage'
import { CaseSideNavDesktop, CaseSideNavMobile } from '../components/case-study/CaseSideNav'
import { KineticHeading } from '../components/KineticHeading'
import { Magnetic } from '../components/Magnetic'
import { NextProject } from '../components/NextProject'
import { Reveal } from '../components/Reveal'
import { ThemeToggle } from '../components/ThemeToggle'
import {
  caseStudyMeta,
  challenge,
  closing,
  ia,
  impact,
  overview,
  principles,
  reflection,
  research,
  workflow,
} from '../data/caseStudy'

function TagPill({ children }: { children: ReactNode }) {
  return (
    <span className="font-mono-label inline-flex items-center border border-hairline px-3 py-1 text-[10.5px] text-mute">
      {children}
    </span>
  )
}

function InfoCard({ tag, title, body }: { tag: string; title: string; body: string }) {
  return (
    <div className="relative border border-hairline p-5 transition-colors hover:border-accent/50">
      <TagPill>{tag}</TagPill>
      <h4 className="mt-3 font-display text-lg tracking-tight text-ink">{title}</h4>
      <p className="mt-2 text-[14px] leading-relaxed text-body">{body}</p>
    </div>
  )
}

function SectionLabel({ label, title }: { label?: string; title: string }) {
  return (
    <div className="mb-6">
      {label && (
        <Reveal>
          <p className="font-mono-label mb-3 flex items-center gap-2 text-[11px] text-mute">
            <span className="h-1 w-1 rounded-full bg-accent" />
            {label}
          </p>
        </Reveal>
      )}
      <KineticHeading
        text={title}
        className="font-display text-3xl tracking-tight text-ink md:text-5xl"
      />
    </div>
  )
}

function Section({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section id={id} className="border-t border-hairline py-20 first:border-t-0 first:pt-0">
      {children}
    </section>
  )
}

export function CaseStudy() {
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
              DataFlowX — Data Contracts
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
              {caseStudyMeta.eyebrow}
            </p>
            <KineticHeading
              as="h1"
              text="Designing trust into data governance"
              className="max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-ink md:text-6xl"
            />
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-body">
              {caseStudyMeta.description}
            </p>
          </Reveal>

          <Reveal
            delay={0.08}
            className="mt-10 grid grid-cols-2 gap-6 border-t border-hairline pt-8 md:grid-cols-4"
          >
            {caseStudyMeta.meta.map((m) => (
              <div key={m.label}>
                <p className="font-mono-label text-[10.5px] text-mute">{m.label}</p>
                <p className="mt-1 text-[15px] text-ink">{m.value}</p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.12} className="mt-8 flex flex-wrap gap-2">
            {caseStudyMeta.tags.map((tag) => (
              <TagPill key={tag}>{tag}</TagPill>
            ))}
          </Reveal>

          <Reveal
            delay={0.16}
            className="mt-12 grid grid-cols-2 gap-6 border-t border-hairline pt-8 md:grid-cols-5"
          >
            {caseStudyMeta.heroMetrics.map((metric) => (
              <div key={metric.label} className={metric.wide ? 'col-span-2' : ''}>
                <p className="font-display text-3xl tracking-tight text-accent md:text-4xl">
                  {metric.value}
                </p>
                <p className="mt-1 text-[13px] leading-snug text-mute">{metric.label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      {/* Cover shot */}
      <div className="border-b border-hairline px-6 py-14 md:px-12">
        <div className="mx-auto max-w-[1400px]">
          <CaseImage
            src={caseStudyMeta.coverImage.src}
            alt={caseStudyMeta.coverImage.alt}
            caption={caseStudyMeta.coverImage.caption}
          />
        </div>
      </div>

      <CaseSideNavMobile />

      {/* Body: side nav + content */}
      <div className="mx-auto flex max-w-[1400px] gap-12 px-6 py-4 md:px-12">
        <CaseSideNavDesktop />

        <div className="min-w-0 flex-1">
          {/* Overview */}
          <Section id="overview">
            <SectionLabel label={overview.numberLabel} title={overview.title} />
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
              <Reveal>
                <p className="text-[16px] leading-relaxed text-body">{overview.body[0]}</p>
                <p className="mt-4 text-[16px] leading-relaxed text-body">{overview.body[1]}</p>
                <blockquote className="mt-8 border-l-2 border-accent pl-5 text-[16px] italic leading-relaxed text-ink">
                  “{overview.quote.text}”
                  <cite className="font-mono-label mt-2 block text-[12px] not-italic text-mute">
                    — {overview.quote.cite}
                  </cite>
                </blockquote>
              </Reveal>
              <Reveal delay={0.06}>
                <p className="font-mono-label mb-4 text-[12px] text-mute">
                  {overview.whyTitle}
                </p>
                <ul className="flex flex-col gap-3">
                  {overview.whyList.map((line) => (
                    <li key={line} className="border-l border-hairline pl-4 text-[15px] text-body">
                      {line}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {overview.stats.map((s) => (
                    <TagPill key={s}>{s}</TagPill>
                  ))}
                </div>
              </Reveal>
            </div>
          </Section>

          {/* Challenge */}
          <Section id="challenge">
            <SectionLabel label={challenge.numberLabel} title={challenge.title} />
            <Reveal className="mb-10 max-w-2xl text-[16px] leading-relaxed text-body">
              {challenge.intro}
            </Reveal>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {challenge.points.map((point, i) => (
                <Reveal key={point.title} delay={i * 0.03}>
                  <InfoCard tag={point.tag} title={point.title} body={point.body} />
                </Reveal>
              ))}
            </div>
            <div className="mt-10 max-w-2xl">
              <CaseImage
                src={challenge.beforeImage.src}
                alt={challenge.beforeImage.alt}
                caption={challenge.beforeImage.caption}
              />
            </div>
          </Section>

          {/* Research */}
          <Section id="research">
            <SectionLabel label={research.numberLabel} title={research.title} />
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
              <Reveal>
                <p className="text-[16px] leading-relaxed text-body">{research.intro}</p>
                <blockquote className="mt-8 border-l-2 border-accent pl-5 text-[16px] italic leading-relaxed text-ink">
                  “{research.quote.text}”
                </blockquote>
              </Reveal>
              <Reveal delay={0.06}>
                <p className="font-mono-label mb-4 text-[12px] text-mute">
                  Research methods
                </p>
                <ul className="flex flex-col gap-3">
                  {research.methods.map((line) => (
                    <li key={line} className="border-l border-hairline pl-4 text-[15px] text-body">
                      {line}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <p className="mb-5 mt-14 text-[15px] font-medium text-ink">
              Four user groups, four distinct needs
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {research.personas.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.03}>
                  <InfoCard tag={p.tag} title={p.title} body={p.body} />
                </Reveal>
              ))}
            </div>

            <p className="mb-5 mt-14 text-[15px] font-medium text-ink">{research.insightsTitle}</p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {research.insights.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.03}>
                  <h4 className="font-display text-lg tracking-tight text-ink">{item.title}</h4>
                  <p className="mt-2 text-[15px] leading-relaxed text-body">{item.body}</p>
                </Reveal>
              ))}
            </div>
          </Section>

          {/* Information Architecture */}
          <Section id="ia">
            <SectionLabel label={ia.numberLabel} title={ia.title} />
            <Reveal className="max-w-2xl text-[16px] leading-relaxed text-body">{ia.intro}</Reveal>
            <Reveal delay={0.05} className="mt-6 flex flex-wrap gap-2">
              {ia.principles.map((p) => (
                <TagPill key={p}>{p}</TagPill>
              ))}
            </Reveal>

            <div className="mt-10">
              <CaseImage src={ia.image.src} alt={ia.image.alt} caption={ia.image.caption} />
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ia.modules.map((m, i) => (
                <Reveal key={m.title} delay={i * 0.02}>
                  <InfoCard tag={m.tag} title={m.title} body={m.body} />
                </Reveal>
              ))}
            </div>

            <div className="mt-10">
              <CaseImage
                src={ia.modulesImage.src}
                alt={ia.modulesImage.alt}
                caption={ia.modulesImage.caption}
                placeholderLabel={ia.modulesImage.placeholderLabel}
              />
            </div>

            <Reveal className="mt-12">
              <p className="mb-5 text-[15px] font-medium text-ink">Data Contract Lifecycle</p>
              <div className="flex flex-wrap items-center gap-3">
                {ia.lifecycle.map((step, i) => (
                  <span key={step} className="flex items-center gap-3">
                    <span className="font-mono-label border border-hairline px-4 py-2 text-[12px] text-ink">
                      {step}
                    </span>
                    {i < ia.lifecycle.length - 1 && <span className="text-accent">→</span>}
                  </span>
                ))}
              </div>
            </Reveal>
          </Section>

          {/* Principles */}
          <Section id="principles">
            <SectionLabel label={principles.numberLabel} title={principles.title} />
            <Reveal className="mb-10 max-w-2xl text-[16px] leading-relaxed text-body">
              {principles.intro}
            </Reveal>
            <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-3">
              {principles.items.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.03} className="border-t border-hairline pt-5">
                  <h4 className="font-display text-lg tracking-tight text-ink">{item.title}</h4>
                  <p className="mt-2 text-[15px] leading-relaxed text-body">{item.body}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.1} className="mt-10 max-w-2xl text-[15px] leading-relaxed text-body">
              {principles.prioritizationNote}
            </Reveal>
          </Section>

          {/* Workflow */}
          <Section id="workflow">
            <SectionLabel label={workflow.numberLabel} title={workflow.title} />
            <Reveal className="mb-12 max-w-2xl text-[16px] leading-relaxed text-body">
              {workflow.intro}
            </Reveal>

            <div className="flex flex-col">
              {workflow.steps.map((step, i) => (
                <Reveal
                  key={step.title}
                  delay={i * 0.02}
                  className="grid grid-cols-1 gap-6 border-t border-hairline py-10 first:border-t-0 md:grid-cols-12"
                >
                  <div className="md:col-span-5">
                    <span className="font-mono-label flex h-7 w-7 items-center justify-center rounded-full border border-accent text-[11px] text-accent">
                      {i + 1}
                    </span>
                    <h4 className="mt-4 font-display text-lg tracking-tight text-ink">{step.title}</h4>
                    <p className="mt-2 text-[14px] leading-relaxed text-body">{step.body}</p>
                  </div>
                  <div className="md:col-span-7">
                    <CaseImage
                      src={step.image.src}
                      alt={step.image.alt}
                      caption={step.image.caption}
                      placeholderLabel={step.image.placeholderLabel}
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </Section>

          {/* Impact */}
          <Section id="impact">
            <SectionLabel label={impact.numberLabel} title={impact.title} />
            <Reveal className="mb-12 grid grid-cols-2 gap-6 border-y border-hairline py-8 md:grid-cols-4">
              {impact.stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-4xl tracking-tight text-accent">{s.value}</p>
                  <p className="mt-1 text-[13px] leading-snug text-mute">{s.label}</p>
                </div>
              ))}
            </Reveal>

            <div className="mb-12">
              <CaseImage
                src={impact.dashboardImage.src}
                alt={impact.dashboardImage.alt}
                caption={impact.dashboardImage.caption}
              />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {impact.cards.map((card, i) => (
                <Reveal key={card.title} delay={i * 0.03}>
                  <InfoCard tag={card.tag} title={card.title} body={card.body} />
                </Reveal>
              ))}
            </div>
          </Section>

          {/* Reflection */}
          <Section id="reflection">
            <SectionLabel label={reflection.numberLabel} title={reflection.title} />
            <div className="flex flex-col">
              {reflection.items.map((item, i) => (
                <Reveal
                  key={item.title}
                  delay={i * 0.02}
                  className="border-t border-hairline py-7 first:border-t-0"
                >
                  <h4 className="font-display text-lg tracking-tight text-ink">{item.title}</h4>
                  <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-body">
                    {item.body}
                  </p>
                </Reveal>
              ))}
            </div>
          </Section>
        </div>
      </div>

      <NextProject currentId="dataflowx-data-contracts" />

      {/* Closing */}
      <div className="mt-10 bg-ink-invert px-6 py-24 text-paper-invert md:px-12 md:py-32">
        <Reveal className="mx-auto max-w-[1400px]">
          <h2 className="max-w-3xl font-display text-4xl leading-[1.1] tracking-tight md:text-6xl">
            {closing.title.split('\n').map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-body-invert">
            {closing.body}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-hairline-invert pt-8">
            <span className="font-mono-label text-[12px] text-body-invert">
              {closing.tag}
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
