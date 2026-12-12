import { motion, useReducedMotion } from 'framer-motion'
import type { ElementType } from 'react'

interface KineticHeadingProps {
  text: string
  as?: ElementType
  className?: string
}

const word = {
  hidden: { opacity: 0, y: 24, rotate: 2 },
  visible: { opacity: 1, y: 0, rotate: 0 },
}

/** Splits a heading into words that stagger in on scroll, instead of fading in as one block. */
export function KineticHeading({ text, as: Tag = 'h2', className }: KineticHeadingProps) {
  const shouldReduceMotion = useReducedMotion()
  const words = text.split(' ')

  if (shouldReduceMotion) {
    return <Tag className={className}>{text}</Tag>
  }

  return (
    <Tag className={className}>
      <motion.span
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        transition={{ staggerChildren: 0.06 }}
        className="inline"
      >
        {words.map((w, i) => (
          <motion.span
            key={`${w}-${i}`}
            variants={word}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block will-change-transform"
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  )
}
