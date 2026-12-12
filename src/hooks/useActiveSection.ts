import { useEffect, useState } from 'react'

/**
 * Tracks which of the given section ids the reader is currently inside.
 *
 * Walks the sections in document order and picks the last one whose top
 * edge has crossed a fixed line near the top of the viewport. This is
 * deliberately not based on IntersectionObserver's intersectionRatio —
 * ratio is relative to each target's own height, so a very tall section
 * (e.g. one with a large screenshot) almost never "wins" against a short
 * neighboring section even while it fills the whole viewport, which made
 * the nav jump straight over it. Comparing plain top-edge position instead
 * works the same regardless of how tall any individual section is.
 */
export function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState(ids[0] ?? '')

  useEffect(() => {
    if (ids.length === 0) return

    const handleScroll = () => {
      const triggerLine = window.innerHeight * 0.3
      let current = ids[0]

      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= triggerLine) {
          current = id
        } else {
          break
        }
      }

      setActive(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [ids])

  return active
}
