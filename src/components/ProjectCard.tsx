import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { type MouseEvent, useRef } from 'react'
import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'
import { ProjectVisual } from './ProjectVisual'
import { SystemSpec } from './SystemSpec'

const MotionLink = motion.create(Link)

interface ProjectCardProps {
  project: Project
  index: number
  featured?: boolean
}

export function ProjectCard({ project, index, featured = false }: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion()
  const rotateX = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })

  const imageRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: imageRef, offset: ['start end', 'end start'] })
  // Parallax drift is only safe on the generated abstract visuals, which
  // bleed infinitely — a real photo/screenshot has real content near its
  // edges, and any extra scale/oversize added to cover the drift ends up
  // cropping into that content (worse the smaller the card renders, e.g.
  // on mobile). So real images get zero parallax, full stop.
  const parallaxDisabled = shouldReduceMotion || Boolean(project.image)
  const parallaxY = useTransform(scrollYProgress, [0, 1], parallaxDisabled ? [0, 0] : [-16, 16])

  const handleTiltMove = (event: MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    const relX = (event.clientX - rect.left) / rect.width - 0.5
    const relY = (event.clientY - rect.top) / rect.height - 0.5
    rotateY.set(relX * 8)
    rotateX.set(relY * -8)
  }

  const handleTiltLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  const content = (
    <>
      <div
        ref={imageRef}
        onMouseMove={handleTiltMove}
        onMouseLeave={handleTiltLeave}
        style={{ perspective: 600 }}
        className={`relative overflow-hidden rounded-[1.75rem] border border-hairline bg-paper-elevated shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)] md:rounded-[2.25rem] ${
          featured ? 'aspect-[2/1]' : 'aspect-[4/3]'
        }`}
      >
        <motion.div
          variants={{ rest: { scale: 1 }, hover: { scale: 1.05 } }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ rotateX, rotateY, y: parallaxY }}
          className={project.image ? 'absolute inset-0' : 'absolute -top-4 -bottom-4 inset-x-0'}
        >
          {project.image ? (
            <img
              src={project.image}
              alt={project.name}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          ) : (
            <ProjectVisual palette={project.palette} variant={index} />
          )}
        </motion.div>

        <motion.div
          variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 bg-ink/10"
        />

      </div>

      <div className="mt-6 flex items-start justify-between gap-4">
        <motion.div variants={{ rest: { x: 0 }, hover: { x: 6 } }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
          <h3 className="font-display text-3xl font-medium tracking-tight text-ink md:text-4xl">
            {project.name}
          </h3>
          <p className="mt-2 text-[17px] text-body">{project.tagline}</p>
        </motion.div>

        <motion.div
          variants={{ rest: { opacity: 0.6, x: 0 }, hover: { opacity: 1, x: 2 } }}
          transition={{ duration: 0.3 }}
          className="mt-1 flex shrink-0 items-center gap-2"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-hairline text-ink transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-paper-invert">
            <ArrowUpRight size={18} />
          </span>
        </motion.div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-[13px] font-medium">
        <span className="rounded-full bg-accent-soft px-3 py-1 text-accent">{project.discipline}</span>
        <span className="rounded-full border border-hairline px-3 py-1 text-body">{project.year}</span>
      </div>

      <SystemSpec system={project.system} wide={featured} />

      <p className="mt-5 inline-flex items-center gap-2 text-[15px] font-medium text-accent">
        Read the case study
        <ArrowUpRight
          size={16}
          className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </p>
    </>
  )

  const sharedProps = {
    'data-cursor': 'view',
    initial: 'rest',
    whileHover: 'hover',
    animate: 'rest',
    className: 'group relative block',
  } as const

  if (project.internal && project.href) {
    return (
      <MotionLink to={project.href} {...sharedProps}>
        {content}
      </MotionLink>
    )
  }

  return (
    <motion.a href={project.href ?? '#'} {...sharedProps}>
      {content}
    </motion.a>
  )
}
