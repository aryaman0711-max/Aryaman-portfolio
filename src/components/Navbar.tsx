import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { profile } from '../data/content'
import { useActiveSection } from '../hooks/useActiveSection'
import { useScrolledPast, useScrollProgress } from '../hooks/useScrollProgress'
import { Magnetic } from './Magnetic'
import { ThemeToggle } from './ThemeToggle'

const links = [
  { label: 'Work', href: '#work', id: 'work' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Experience', href: '#experience', id: 'experience' },
]
// Includes sections that have no nav link so the highlight clears instead of sticking on the previous link.
const sectionIds = ['top', ...links.map((l) => l.id), 'quick-view', 'process', 'certificates', 'contact']

const initials = profile.name
  .split(' ')
  .filter((_, i, all) => i === 0 || i === all.length - 1)
  .map((part) => part[0])
  .join('')

function AvailabilityDot() {
  return (
    <span className="relative flex h-2 w-2">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fresh opacity-60" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-fresh" />
    </span>
  )
}

export function Navbar() {
  const scrolled = useScrolledPast(32)
  const progress = useScrollProgress()
  const active = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled ? 'bg-paper/85 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="h-[3px] w-full bg-transparent">
        <div
          style={{ width: `${progress * 100}%` }}
          className="h-full rounded-r-full bg-accent transition-[width] duration-150 ease-out"
        />
      </div>

      <div
        className={`border-b transition-colors duration-500 ${
          scrolled ? 'border-hairline' : 'border-transparent'
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-[1496px] items-center justify-between px-6 py-3.5 md:px-12"
        >
          <a href="#top" data-cursor="link" className="group flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-soft font-display text-[13px] font-semibold text-accent transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105"
            >
              {initials}
            </span>
            <span className="hidden font-display text-[16px] font-medium tracking-tight text-ink sm:inline">
              {profile.name}
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((link) => {
              const isActive = active === link.id
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-cursor="link"
                    aria-current={isActive ? 'true' : undefined}
                    className={`rounded-full px-4 py-2 text-[14px] font-medium transition-colors duration-200 ${
                      isActive
                        ? 'bg-paper-elevated text-ink'
                        : 'text-body hover:bg-paper-elevated/70 hover:text-ink'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 rounded-full border border-hairline bg-paper/60 px-3.5 py-1.5 text-[13px] font-medium text-body xl:flex">
              <AvailabilityDot />
              {profile.availability}
            </span>

            <Magnetic strength={0.25} className="hidden md:block">
              <a
                href="#contact"
                data-cursor="link"
                className="group inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-[14px] font-medium text-paper transition-all duration-200 hover:bg-accent hover:text-paper-invert"
              >
                Let’s talk
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </Magnetic>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-ink md:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-hairline bg-paper md:hidden"
          >
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } } }}
              className="flex flex-col gap-1 px-6 py-6"
            >
              {[...links, { label: 'Contact', href: '#contact', id: 'contact' }].map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } },
                  }}
                  className="py-3 font-display text-2xl tracking-tight text-ink"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.span
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } },
                }}
                className="mt-4 flex items-center gap-2 text-[14px] text-body"
              >
                <AvailabilityDot />
                {profile.availability}
              </motion.span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
