import { AnimatePresence, motion } from 'framer-motion'
import { useIntro } from './context/IntroContext'
import IntroSequence from './components/intro/IntroSequence'

// Main content — placeholder until Day 4
function MainContent() {
  return (
    <motion.div
      className="min-h-screen flex items-center justify-center"
      style={{ background: 'linear-gradient(135deg, #1A0F2E 0%, #2A1A2E 100%)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="text-center">
        <h1
          className="font-display font-black text-white mb-4"
          style={{ fontSize: 'clamp(32px, 6vw, 64px)', textShadow: '0 0 40px #FFB7C566' }}
        >
          Building AI that feels like magic
        </h1>
        <p className="font-body text-[#C9B8FF] text-lg">
          Hero section coming Day 4 ✦
        </p>
      </div>
    </motion.div>
  )
}

export default function App() {
  const { introComplete } = useIntro()

  return (
    <>
      <AnimatePresence mode="wait">
        {!introComplete && <IntroSequence key="intro" />}
      </AnimatePresence>

      <AnimatePresence>
        {introComplete && <MainContent key="main" />}
      </AnimatePresence>
    </>
  )
}