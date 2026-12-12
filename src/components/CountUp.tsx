import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

interface CountUpProps {
  to: number
  suffix?: string
  className?: string
}

/** Counts from 0 up to `to` the first time it scrolls into view. Shows the final value instantly for reduced motion. */
export function CountUp({ to, suffix = '', className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const reduceMotion = useReducedMotion()
  const [value, setValue] = useState(reduceMotion ? to : 0)

  useEffect(() => {
    if (!inView || reduceMotion) return
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setValue(Math.round(latest)),
    })
    return () => controls.stop()
  }, [inView, reduceMotion, to])

  const shown = reduceMotion ? to : value
  return (
    <span ref={ref} className={className} aria-label={`${to.toLocaleString('en-US')}${suffix}`}>
      <span aria-hidden="true">
        {shown.toLocaleString('en-US')}
        {suffix}
      </span>
    </span>
  )
}
