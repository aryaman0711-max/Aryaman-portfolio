import { useEffect, useState } from 'react'

/** Overall page scroll progress from 0 (top) to 1 (bottom). */
export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const current = scrollHeight > 0 ? window.scrollY / scrollHeight : 0
      setProgress(Math.min(1, Math.max(0, current)))
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  return progress
}

/** True once the page has scrolled past `threshold` pixels. */
export function useScrolledPast(threshold = 24): boolean {
  const [past, setPast] = useState(false)

  useEffect(() => {
    const handleScroll = () => setPast(window.scrollY > threshold)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [threshold])

  return past
}
