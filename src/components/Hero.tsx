import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Mail, MapPin } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { home, profile } from '../data/content'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}

const item = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
}

const portrait = {
  hidden: { opacity: 0, y: 36, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] as const } },
}

export function Hero() {
  const shouldReduceMotion = useReducedMotion()
  const { theme } = useTheme()
  const variants = shouldReduceMotion ? undefined : container
  const childVariants = shouldReduceMotion ? undefined : item
  const portraitVariants = shouldReduceMotion ? undefined : portrait

  // Full-bleed photographic backdrop, swapped per theme. The subject sits
  // on the right of the artwork, so on large screens it's anchored right and
  // a paper-coloured wash from the left keeps the copy legible. Below lg the
  // image drops beneath the copy instead, so the text never covers the face.
  const bgSrc = theme === 'dark' ? '/hero-bg-dark.webp' : '/hero-bg-light.webp'
  const bgAlt = `${profile.name} surrounded by product design sketches and UI cards`

  return (
    <section
      id="top"
      className="relative flex flex-col overflow-hidden pt-28 lg:min-h-[max(640px,min(100svh,52vw))] lg:justify-center"
    >
      <motion.div
        key={bgSrc}
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 hidden lg:block"
      >
        <img
          src={bgSrc}
          alt=""
          fetchPriority="high"
          className="h-full w-full object-cover object-[85%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-paper from-15% via-paper/75 via-35% to-transparent to-60%" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-paper to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-paper/80 to-transparent" />
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={variants}
        className="relative z-10 mx-auto w-full max-w-[1496px] px-6 md:px-12"
      >
        <div className="max-w-xl lg:max-w-[min(560px,42vw)]">
          <motion.p
            variants={childVariants}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-hairline bg-paper/70 py-1.5 pl-3.5 pr-4 text-[14px] font-medium text-ink shadow-sm backdrop-blur"
          >
            <span aria-hidden="true" className="animate-wave text-[17px] leading-none">
              👋
            </span>
            Hi, I’m {profile.name.split(' ')[0]} — a {profile.role.toLowerCase()}
          </motion.p>

          <motion.h1
            variants={childVariants}
            className="font-display text-[12vw] font-medium leading-[0.98] tracking-[-0.03em] text-ink sm:text-[48px] md:text-[56px] xl:text-[64px]"
          >
            {home.hero.headlineStart}{' '}
            <span className="text-accent">{home.hero.headlineHighlight}</span>
            {home.hero.headlineEnd ? ` ${home.hero.headlineEnd}` : null}
          </motion.h1>

          <motion.div
            variants={childVariants}
            className="mt-8 flex max-w-md flex-col gap-8"
          >
            <p className="text-[18px] leading-relaxed text-body">{home.hero.intro}</p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#work"
                data-cursor="link"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-[15px] font-medium text-paper-invert shadow-[0_10px_28px_-10px_var(--color-accent)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-10px_var(--color-accent)]"
              >
                {home.hero.primaryCta}
                <ArrowDown
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                />
              </a>
              <a
                href="#contact"
                data-cursor="link"
                className="inline-flex items-center gap-2 rounded-full border border-hairline bg-paper/70 px-6 py-3.5 text-[15px] font-medium text-ink backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              >
                <Mail size={16} />
                {home.hero.secondaryCta}
              </a>
            </div>

            <a
              href="#quick-view"
              data-cursor="link"
              className="group -mt-3 inline-flex w-fit items-center gap-2 text-[15px] font-medium text-accent underline-offset-4 hover:underline"
            >
              {home.hero.quickViewCta}
              <ArrowDown
                size={15}
                className="-rotate-45 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>

            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-mute">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} />
                Based in {profile.location}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-fresh" />
                {profile.availability}
              </span>
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Below lg: the artwork sits under the copy, cropped to the subject. */}
      <motion.div
        key={`${bgSrc}-inline`}
        variants={portraitVariants}
        initial="hidden"
        animate="visible"
        className="relative mt-12 lg:hidden"
      >
        <img
          src={bgSrc}
          alt={bgAlt}
          className="aspect-[4/3] w-full object-cover object-[76%_center] sm:aspect-[16/9]"
        />
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-paper to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-paper to-transparent" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="pointer-events-none absolute inset-x-0 bottom-10 z-10 hidden justify-center lg:flex"
      >
        <div className="flex flex-col items-center gap-3">
          <span className="text-[13px] text-mute">Scroll to explore</span>
          <motion.span
            animate={shouldReduceMotion ? undefined : { y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-10 w-px bg-hairline"
          />
        </div>
      </motion.div>
    </section>
  )
}
