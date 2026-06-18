import { useState, useEffect } from 'react'
import { useScroll } from '../context/ScrollContext'

/**
 * Returns scroll progress 0–1 for a given element ref.
 * If no ref provided, returns page scroll progress.
 */
export function useScrollProgress(ref = null) {
  const { scrollY } = useScroll()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (ref?.current) {
      const el = ref.current
      const rect = el.getBoundingClientRect()
      const start = rect.top + scrollY - window.innerHeight
      const end = rect.bottom + scrollY
      const range = end - start
      const p = Math.min(1, Math.max(0, (scrollY - start) / range))
      setProgress(p)
    } else {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(totalHeight > 0 ? scrollY / totalHeight : 0)
    }
  }, [scrollY, ref])

  return progress
}
