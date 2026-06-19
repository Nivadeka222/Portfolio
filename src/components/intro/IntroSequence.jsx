import { useEffect, useRef, useState, useCallback, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import { motion, AnimatePresence } from 'framer-motion'
import { useIntro } from '../../context/IntroContext'
import {
  NebulaBackground,
  ParticleBurst,
  CenterStar,
  Fireflies,
  LightingRig,
  GodRaySpot,
  IntroNova,
  IntroCamera,
} from './IntroScene3D'
import { useIsMobile } from '../../hooks/useReducedMotion'

// ─── Timing ───────────────────────────────────────────────────────────────────
const T = {
  STAR:     0.5,   // Phase 1: star appears
  EXPLODE:  2.2,   // Phase 2: star explodes into dust
  CONVERGE: 4.8,   // Phase 3: dust converges, Nova materializes
  WORLD:    7.5,   // Phase 4: Nova waves
  PUSHCAM:  9.5,   // Phase 5: camera pushes in, text appears
  TEXT:     10.2,   // Name text fades in (behind)
  CTA:     11.5,   // CTA button appears
}

// Phase name → numeric phase for R3F components
const PHASE_NUM = {
  void:       0,
  star:       1,
  exploding:  2,
  converging: 3,
  waving:     4,
  closeup:    5,
}

// ─── Depth-of-field Name Text (behind canvas) ─────────────────────────────────
// Renders BEHIND the canvas at a lower z-index. Canvas has alpha:true so
// Nova floats over this blurred, "distant" text.
function DepthName({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ zIndex: 1 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1
            style={{
              fontFamily: 'Nunito, sans-serif',
              fontWeight: 800,
              fontSize: 'clamp(52px, 10vw, 140px)',
              color: 'rgba(248,244,255,0.18)',
              textAlign: 'center',
              letterSpacing: '-0.03em',
              lineHeight: 1,
              filter: 'blur(3px)',
              textShadow: '0 0 80px rgba(255,183,197,0.15), 0 0 120px rgba(201,184,255,0.1)',
              userSelect: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            Niva Rani Deka
          </h1>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ─── CTA Button (in front of canvas) ──────────────────────────────────────────
function EnterCTA({ show, onCTA }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="absolute inset-0 flex flex-col items-center pointer-events-none"
          style={{ zIndex: 20, justifyContent: 'flex-end', paddingBottom: 'clamp(60px, 12vh, 140px)' }}
          exit={{ opacity: 0 }}
        >
          <motion.button
            className="pointer-events-auto"
            style={{
              fontFamily: 'DM Sans, sans-serif',
              fontWeight: 500,
              fontSize: 16,
              color: '#fff',
              background: 'linear-gradient(135deg, #FFB7C5 0%, #E8739A 100%)',
              border: 'none',
              borderRadius: 100,
              padding: '14px 36px',
              cursor: 'pointer',
              boxShadow: '0 0 40px #FFB7C566, 0 4px 20px rgba(232,115,154,0.4)',
            }}
            initial={{ opacity: 0, scale: 0.82, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.97 }}
            onClick={onCTA}
          >
            ✦ Enter My Universe
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ─── Skip button ──────────────────────────────────────────────────────────────
function SkipButton({ onSkip }) {
  return (
    <motion.button
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
      onClick={onSkip}
      style={{ position: 'fixed', top: 24, right: 28, zIndex: 100, fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: 'rgba(255,255,255,0.55)', background: 'rgba(13,10,30,0.45)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 100, padding: '7px 18px', cursor: 'pointer' }}
      whileHover={{ color: '#fff', borderColor: 'rgba(255,183,197,0.5)' }}
    >
      Skip →
    </motion.button>
  )
}

// ─── R3F scene ────────────────────────────────────────────────────────────────
function IntroR3FScene({ phase, isMobile }) {
  const numPhase = PHASE_NUM[phase] ?? 0
  const showParticles = numPhase >= 2
  const showFireflies = numPhase >= 3

  // Determine which Nova animation to show
  const novaAnim = numPhase >= 4 ? 'nova_wave' : 'nova_idle'

  return (
    <>
      <IntroCamera phase={numPhase} />
      <LightingRig />
      <Suspense fallback={null}><NebulaBackground /></Suspense>
      <CenterStar phase={numPhase} />
      {showParticles && <ParticleBurst phase={numPhase} count={isMobile ? 1200 : 3500} />}
      <GodRaySpot phase={numPhase} />
      <IntroNova phase={numPhase} animationName={novaAnim} />
      <Fireflies visible={showFireflies} count={isMobile ? 25 : 50} />
      <EffectComposer>
        <Bloom
          intensity={showParticles && numPhase < 4 ? 2.8 : 1.2}
          luminanceThreshold={0.15}
          luminanceSmoothing={0.9}
          blendFunction={BlendFunction.ADD}
          mipmapBlur={!isMobile}
        />
        <Vignette offset={0.3} darkness={0.72} blendFunction={BlendFunction.NORMAL} />
      </EffectComposer>
    </>
  )
}

// ─── Master orchestrator ──────────────────────────────────────────────────────
export default function IntroSequence() {
  const { setIntroComplete } = useIntro()
  const [phase, setPhase]         = useState('void')
  const [showName, setShowName]   = useState(false)
  const [showCTA, setShowCTA]     = useState(false)
  const timers = useRef([])
  const isMobile = useIsMobile()

  const schedule = (fn, sec) => { const id = setTimeout(fn, sec * 1000); timers.current.push(id) }
  const clearAll = useCallback(() => { timers.current.forEach(clearTimeout); timers.current = [] }, [])
  const done = useCallback(() => { clearAll(); setIntroComplete(true) }, [clearAll, setIntroComplete])

  useEffect(() => {
    schedule(() => setPhase('star'),       T.STAR)
    schedule(() => setPhase('exploding'),  T.EXPLODE)
    schedule(() => setPhase('converging'), T.CONVERGE)
    schedule(() => setPhase('waving'),     T.WORLD)
    schedule(() => setPhase('closeup'),    T.PUSHCAM)
    schedule(() => setShowName(true),      T.TEXT)
    schedule(() => setShowCTA(true),       T.CTA)
    return clearAll
  }, []) // eslint-disable-line

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#0D0A1E', zIndex: 1000, overflow: 'hidden' }}>
      {/* Layer 1 (bottom): Blurred name text — behind canvas */}
      <DepthName show={showName} />

      {/* Layer 2 (middle): R3F Canvas — alpha:true so name text shows through */}
      <Canvas
        camera={{ position: [0, 0.5, 6], fov: 50 }}
        dpr={isMobile ? [1, 1] : [1, 1.5]}
        gl={{ alpha: true, antialias: !isMobile }}
        style={{ position: 'absolute', inset: 0, zIndex: 5 }}
        onCreated={({ gl }) => {
          gl.setClearColor('#0D0A1E', 0)
        }}
      >
        <IntroR3FScene phase={phase} isMobile={isMobile} />
      </Canvas>

      {/* Layer 3 (top): CTA button — in front of everything */}
      <EnterCTA show={showCTA} onCTA={done} />
      <SkipButton onSkip={done} />
    </div>
  )
}