import { useEffect, useState } from 'react'

/** Detects coarse-pointer / touch devices so desktop-only affordances (custom cursor) can bail out. */
export function useIsTouchDevice(): boolean {
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(hover: none), (pointer: coarse)')
    setIsTouch(query.matches)
    const handleChange = (event: MediaQueryListEvent) => setIsTouch(event.matches)
    query.addEventListener('change', handleChange)
    return () => query.removeEventListener('change', handleChange)
  }, [])

  return isTouch
}
