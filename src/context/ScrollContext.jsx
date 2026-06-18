import { createContext, useContext, useEffect, useRef } from 'react'
import Lenis from '@studio-freight/lenis'
import { useIntro } from './IntroContext'

const ScrollContext = createContext(null)

export function ScrollProvider({ children }) {
  const lenisRef = useRef(null)
  const { introComplete } = useIntro()

  useEffect(() => {
    // Create Lenis instance
    const lenis = new Lenis({
      lerp: 0.08,        // cinematic slow feel per spec
      smoothWheel: true,
    })
    lenisRef.current = lenis

    // RAF loop
    let rafId
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    if (introComplete) {
      rafId = requestAnimationFrame(raf)
    } else {
      lenis.stop()
    }

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [introComplete])

  return (
    <ScrollContext.Provider value={lenisRef}>
      {children}
    </ScrollContext.Provider>
  )
}

export function useLenis() {
  return useContext(ScrollContext)
}