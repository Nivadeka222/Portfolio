import { createContext, useContext, useState } from 'react'

const IntroContext = createContext(null)

export function IntroProvider({ children }) {
  const [introComplete, setIntroComplete] = useState(false)

  return (
    <IntroContext.Provider value={{ introComplete, setIntroComplete }}>
      {children}
    </IntroContext.Provider>
  )
}

export function useIntro() {
  const ctx = useContext(IntroContext)
  if (!ctx) throw new Error('useIntro must be used inside IntroProvider')
  return ctx
}