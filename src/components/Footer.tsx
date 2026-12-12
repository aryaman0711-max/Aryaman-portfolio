import { ArrowUp, PencilLine } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../data/content'
import { Magnetic } from './Magnetic'

const links = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export function Footer() {
  return (
    <footer className="bg-ink-invert px-6 pb-10 pt-4 text-body-invert md:px-12">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col items-start justify-between gap-8 border-t border-hairline-invert pt-10 md:flex-row md:items-center">
          <div>
            <p className="font-display text-2xl font-medium tracking-tight text-paper-invert md:text-3xl">
              Thanks for stopping by.
            </p>
            <p className="mt-1 font-hand text-[26px] leading-tight text-accent-invert">
              Hope to hear from you soon!
            </p>
          </div>

          <nav
            aria-label="Portfolio footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[14px] font-medium"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-cursor="link"
                className="text-body-invert transition-colors hover:text-paper-invert"
              >
                {link.label}
              </a>
            ))}
            {/* The CMS saves through the dev server, so the link only appears in `npm run dev`. */}
            {import.meta.env.DEV && (
              <Link
                to="/cms"
                data-cursor="link"
                aria-label="Open content manager"
                className="flex items-center gap-1.5 rounded-full border border-hairline-invert px-3.5 py-1.5 text-body-invert transition-colors hover:border-accent-invert hover:text-paper-invert"
              >
                <PencilLine size={13} />
                CMS
              </Link>
            )}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 border-t border-hairline-invert pt-6 text-[13px] md:flex-row md:justify-between md:gap-0">
          <span>
            © 2026 {profile.name} · Made with care in {profile.location}
          </span>
          <Magnetic strength={0.4} className="inline-block">
            <a
              href="#top"
              data-cursor="link"
              className="flex items-center gap-2 rounded-full border border-hairline-invert px-4 py-2 font-medium text-paper-invert transition-colors hover:border-accent-invert"
            >
              Back to top
              <ArrowUp size={14} />
            </a>
          </Magnetic>
        </div>
      </div>
    </footer>
  )
}
