import { ExternalLink, Mail } from 'lucide-react'
import { home, social } from '../data/content'
import { CopyEmailButton } from './CopyEmailButton'
import { Reveal } from './Reveal'

const pill =
  'inline-flex items-center gap-2 rounded-full px-5 py-3 text-[15px] font-medium transition-all duration-200 hover:-translate-y-0.5'

/** The 30-second recruiter summary: who, how long, proof, availability — and one-click ways to reach out. */
export function QuickView() {
  const { quickView } = home
  const linkedIn = social.find((s) => /linkedin/i.test(s.label))

  return (
    <section id="quick-view" className="px-6 py-20 md:px-12 md:py-24">
      <Reveal className="mx-auto max-w-[1400px]">
        <div className="grid gap-10 rounded-[2rem] border border-accent/25 bg-gradient-to-br from-accent-soft to-paper-elevated p-7 md:grid-cols-12 md:gap-12 md:rounded-[2.5rem] md:p-12">
          <div className="md:col-span-5">
            <p className="font-hand text-[30px] leading-none text-accent">For recruiters</p>
            <h2 className="mt-4 font-display text-3xl font-medium leading-[1.1] tracking-tight text-ink md:text-4xl">
              {quickView.title}
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-body">{quickView.intro}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <CopyEmailButton className={`${pill} bg-accent text-paper-invert shadow-[0_10px_28px_-12px_var(--color-accent)]`} />
              {linkedIn && (
                <a
                  href={linkedIn.href}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="link"
                  className={`${pill} border border-hairline bg-paper text-ink hover:border-accent hover:text-accent`}
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  LinkedIn
                </a>
              )}
              <a
                href="#contact"
                data-cursor="link"
                className={`${pill} border border-hairline bg-paper text-ink hover:border-accent hover:text-accent`}
              >
                <Mail size={16} aria-hidden="true" />
                Send a message
              </a>
            </div>
          </div>

          <dl className="flex flex-col divide-y divide-hairline rounded-3xl border border-hairline bg-paper/80 px-6 backdrop-blur md:col-span-7 md:px-8">
            {quickView.rows.map((row) => (
              <div key={row.label} className="grid gap-1 py-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
                <dt className="text-[14px] font-medium text-mute">{row.label}</dt>
                <dd className="text-[16px] leading-relaxed text-ink">{row.value}</dd>
              </div>
            ))}
            <div className="grid gap-2 py-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
              <dt className="text-[14px] font-medium text-mute">Strongest at</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {quickView.strengths.map((s) => (
                    <li key={s} className="rounded-full bg-accent-soft px-3.5 py-1.5 text-[14px] font-medium text-accent">
                      {s}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </Reveal>
    </section>
  )
}
