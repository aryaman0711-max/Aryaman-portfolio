import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useIsTouchDevice } from '../hooks/useIsTouchDevice'

type CursorState = 'default' | 'link' | 'view' | 'text'

/** Anything clickable gets the "link" treatment automatically — no data attribute needed. */
const INTERACTIVE =
  'a[href], button:not(:disabled), summary, select, label[for], [role="button"], [role="link"], [role="tab"]'
/** Text-entry fields keep the native I-beam so typing feels natural. */
const TEXT_FIELD =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]):not([type="range"]), textarea, [contenteditable="true"]'

function resolveState(target: EventTarget | null): CursorState {
  if (!(target instanceof Element)) return 'default'
  if (target.closest(TEXT_FIELD)) return 'text'
  const explicit = target.closest('[data-cursor]')?.getAttribute('data-cursor')
  if (explicit === 'view' || explicit === 'link') return explicit
  if (target.closest(INTERACTIVE)) return 'link'
  return 'default'
}

/**
 * Desktop-only custom cursor: a crisp dot that tracks the pointer exactly,
 * plus a soft ring that trails it. The ring grows over anything clickable,
 * turns into a "View" bubble over project cards, and steps aside over text
 * fields so the native I-beam shows.
 *
 * The native cursor is only hidden (via `html[data-custom-cursor]`) once the
 * first real mouse movement has been seen, so users never end up with no
 * cursor at all — not before JS runs, not on touch, not on the /cms editor.
 */
export function CustomCursor() {
  const isTouch = useIsTouchDevice()
  const reduceMotion = useReducedMotion()
  const { pathname } = useLocation()
  const [hover, setHover] = useState<{ path: string; value: CursorState }>({ path: '', value: 'default' })
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)
  const springX = useSpring(mouseX, { damping: 38, stiffness: 520, mass: 0.35 })
  const springY = useSpring(mouseY, { damping: 38, stiffness: 520, mass: 0.35 })
  // Reduced motion: no trailing — the ring sits exactly on the pointer.
  const ringX = reduceMotion ? mouseX : springX
  const ringY = reduceMotion ? mouseY : springY

  // A hover state recorded on a previous route is stale (the DOM changed under the pointer).
  const state: CursorState = hover.path === pathname ? hover.value : 'default'
  const enabled = !isTouch && pathname !== '/cms'

  useEffect(() => {
    if (!enabled) return
    const root = document.documentElement

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      mouseX.set(event.clientX)
      mouseY.set(event.clientY)
      root.dataset.customCursor = 'on'
      setVisible(true)
    }
    const handleOver = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') {
        setHover({ path: window.location.pathname, value: resolveState(event.target) })
      }
    }
    const handleDown = () => setPressed(true)
    const handleUp = () => setPressed(false)
    const handleLeave = () => {
      setVisible(false)
      setPressed(false)
    }
    const handleEnter = () => setVisible(true)

    window.addEventListener('pointermove', handleMove, { passive: true })
    window.addEventListener('pointerover', handleOver, { passive: true })
    window.addEventListener('pointerdown', handleDown)
    window.addEventListener('pointerup', handleUp)
    window.addEventListener('blur', handleLeave)
    root.addEventListener('mouseleave', handleLeave)
    root.addEventListener('mouseenter', handleEnter)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerover', handleOver)
      window.removeEventListener('pointerdown', handleDown)
      window.removeEventListener('pointerup', handleUp)
      window.removeEventListener('blur', handleLeave)
      root.removeEventListener('mouseleave', handleLeave)
      root.removeEventListener('mouseenter', handleEnter)
      delete root.dataset.customCursor
    }
  }, [enabled, mouseX, mouseY])

  if (!enabled) return null

  const shown = visible && state !== 'text'
  const isView = state === 'view'
  const isLink = state === 'link'
  const ease = [0.22, 1, 0.36, 1] as const
  const duration = reduceMotion ? 0 : 0.22

  // Each layer is its own fixed element (not wrapped in a shared parent) so
  // `mix-blend-difference` blends against the page, keeping the dot and ring
  // visible on light surfaces, dark surfaces and photos alike.
  return (
    <>
      {/* Exact-position dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] size-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white mix-blend-difference"
        style={{ x: mouseX, y: mouseY }}
        animate={{
          opacity: shown && !isView ? 1 : 0,
          scale: isLink ? 0 : pressed ? 0.6 : 1,
        }}
        transition={{ duration, ease }}
      />

      {/* Trailing ring */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white mix-blend-difference"
        style={{ x: ringX, y: ringY }}
        animate={{
          width: isLink ? 52 : 34,
          height: isLink ? 52 : 34,
          opacity: shown && !isView ? 1 : 0,
          scale: pressed ? 0.82 : 1,
          backgroundColor: isLink ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0)',
        }}
        transition={{ duration, ease }}
      />

      {/* "View" bubble over project cards */}
      <AnimatePresence>
        {shown && isView && (
          <motion.div
            key="view"
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2"
            style={{ x: ringX, y: ringY }}
          >
            <motion.div
              className="font-mono-label flex size-[88px] items-center justify-center rounded-full bg-accent text-[11px] font-medium text-paper-invert shadow-[0_8px_30px_-6px_rgba(47,107,237,0.55)]"
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: pressed ? 0.9 : 1, opacity: 1 }}
              exit={{ scale: 0.4, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.28, ease }}
            >
              View
              <span aria-hidden="true" className="ml-1">
                ↗
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
