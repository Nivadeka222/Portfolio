import { useEffect, useRef, useState, useCallback } from 'react'
import { Canvas } from '@react-three/fiber'
import { gsap } from 'gsap'
import { motion, AnimatePresence } from 'framer-motion'
import NovaModel from '../nova/NovaModel'
import NovaCanvas from '../nova/NovaCanvas'
import { useIntro } from '../../context/IntroContext'

// ─── Constants ────────────────────────────────────────────────────────────────
const PARTICLE_COUNT = 3000
const COLORS = ['#FFE8A3', '#FFB7C5', '#A8F0FF', '#F8F4FF']

// ─── Scene timing (seconds) ───────────────────────────────────────────────────
const T = {
  STARS_IN:        0.3,   // star field fades in
  STAR_PULSE_IN:   0.8,   // center star appears
  EXPLOSION:       2.0,   // Scene 2 start
  EXPLOSION_PEAK:  2.6,   // white flash
  CONVERGE:        4.5,   // Scene 3 — particles fly inward
  NOVA_FADE_IN:    5.5,   // Nova GLB starts fading in
  NOVA_FULL:       7.0,   // Nova fully visible
  WORLD_REVEAL:    7.8,   // Scene 4 — aurora bg, petals, island
  WAVE_START:      9.5,   // Scene 5 — nova_wave
  TEXT_1:          9.8,
  TEXT_2:         10.4,
  CTA:            11.2,
  TOTAL:          12.5,
}

// ─── Particle helpers ─────────────────────────────────────────────────────────
function randomBetween(a, b) { return a + Math.random() * (b - a) }
function randomColor() { return COLORS[Math.floor(Math.random() * COLORS.length)] }

function createParticles(canvas) {
  const particles = []
  const cx = canvas.width / 2
  const cy = canvas.height / 2

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const angle = Math.random() * Math.PI * 2
    const dist = randomBetween(80, Math.max(canvas.width, canvas.height) * 0.7)
    particles.push({
      id: i,
      color: randomColor(),
      size: randomBetween(1.5, 4),
      // start at center, explode to finalX/Y, then converge back
      x: cx,
      y: cy,
      finalX: cx + Math.cos(angle) * dist,
      finalY: cy + Math.sin(angle) * dist,
      opacity: 0,
    })
  }
  return particles
}

// ─── Canvas 2D particle renderer ─────────────────────────────────────────────
function ParticleCanvas({ phase }) {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const tlRef = useRef(null)
  const rafRef = useRef(null)
  const phaseRef = useRef(phase)

  useEffect(() => { phaseRef.current = phase }, [phase])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    function resize() {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    particlesRef.current = createParticles(canvas)

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (const p of particlesRef.current) {
        if (p.opacity <= 0) continue
        ctx.globalAlpha = p.opacity
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      rafRef.current = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [])

  // Explosion phase: burst out
  useEffect(() => {
    if (phase !== 'exploding') return
    const canvas = canvasRef.current
    const cx = canvas.width / 2
    const cy = canvas.height / 2

    // Reset all to center
    particlesRef.current.forEach(p => {
      p.x = cx; p.y = cy; p.opacity = 0
    })

    // Stagger burst
    particlesRef.current.forEach((p, i) => {
      const delay = (i / PARTICLE_COUNT) * 0.8
      gsap.to(p, {
        x: p.finalX,
        y: p.finalY,
        opacity: randomBetween(0.5, 1),
        duration: randomBetween(1, 2),
        delay,
        ease: 'power2.out',
      })
    })
  }, [phase])

  // Converge phase: fly back to center
  useEffect(() => {
    if (phase !== 'converging') return
    const canvas = canvasRef.current
    const cx = canvas.width / 2
    const cy = canvas.height / 2

    particlesRef.current.forEach((p, i) => {
      const delay = (i / PARTICLE_COUNT) * 1.2
      gsap.to(p, {
        x: cx,
        y: cy,
        opacity: 0,
        duration: randomBetween(0.8, 1.8),
        delay,
        ease: 'power3.in',
      })
    })
  }, [phase])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 5 }}
    />
  )
}

// ─── Star field (CSS dots) ────────────────────────────────────────────────────
function StarField({ visible }) {
  const stars = useRef(
    Array.from({ length: 200 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: randomBetween(1, 2.5),
      opacity: randomBetween(0.3, 1),
      delay: Math.random() * 2,
    }))
  ).current

  return (
    <motion.div
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 2 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 1.5 }}
    >
      {stars.map(s => (
        <div
          key={s.id}
          className="absolute rounded-full bg-[#FFE8A3]"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            opacity: s.opacity,
            animation: `glow-pulse ${2 + s.delay}s ease-in-out infinite alternate`,
          }}
        />
      ))}
    </motion.div>
  )
}

// ─── Center star ──────────────────────────────────────────────────────────────
function CenterStar({ phase }) {
  const visible = ['star', 'exploding'].includes(phase)
  const exploding = phase === 'exploding'

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: '50%', top: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 10,
      }}
      animate={{
        scale: exploding ? [1, 8, 20] : [1, 1.3, 1],
        opacity: exploding ? [1, 1, 0] : visible ? 1 : 0,
      }}
      transition={
        exploding
          ? { duration: 0.8, ease: 'easeIn' }
          : { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }
      }
    >
      {/* Core */}
      <div
        className="rounded-full"
        style={{
          width: 12,
          height: 12,
          background: '#FFE8A3',
          boxShadow: '0 0 20px 8px #FFE8A3, 0 0 60px 20px #FFB7C5, 0 0 100px 40px #C9B8FF44',
        }}
      />
    </motion.div>
  )
}

// ─── White flash overlay ──────────────────────────────────────────────────────
function FlashOverlay({ visible }) {
  return (
    <motion.div
      className="absolute inset-0 bg-white pointer-events-none"
      style={{ zIndex: 20 }}
      animate={{ opacity: visible ? [0, 0.9, 0] : 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    />
  )
}

// ─── Aurora background (Scene 4+) ────────────────────────────────────────────
function AuroraBackground({ visible }) {
  return (
    <motion.div
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 2, ease: 'easeInOut' }}
    >
      <div
        className="w-full h-full"
        style={{
          background: `
            radial-gradient(ellipse at 20% 50%, #C9B8FF33 0%, transparent 60%),
            radial-gradient(ellipse at 80% 30%, #FFB7C533 0%, transparent 60%),
            radial-gradient(ellipse at 50% 80%, #A8F0FF22 0%, transparent 50%),
            linear-gradient(180deg, #0D0A1E 0%, #1A0F2E 40%, #2A1040 100%)
          `,
        }}
      />
    </motion.div>
  )
}

// ─── Floating island ─────────────────────────────────────────────────────────
function FloatingIsland({ visible }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        bottom: '12%',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 6,
      }}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 40 }}
      transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <svg width="340" height="80" viewBox="0 0 340 80" fill="none">
        {/* Island top surface */}
        <ellipse cx="170" cy="28" rx="150" ry="28"
          fill="url(#islandTop)" />
        {/* Island body */}
        <path d="M20 28 Q40 70 170 72 Q300 70 320 28 Q260 56 170 56 Q80 56 20 28Z"
          fill="url(#islandBody)" />
        {/* Grass rim highlight */}
        <ellipse cx="170" cy="28" rx="150" ry="12"
          fill="url(#grassRim)" opacity="0.7" />
        {/* Glow underneath */}
        <ellipse cx="170" cy="68" rx="110" ry="10"
          fill="#C9B8FF" opacity="0.25" />
        <defs>
          <radialGradient id="islandTop" cx="50%" cy="40%">
            <stop offset="0%" stopColor="#C9E8A0" />
            <stop offset="60%" stopColor="#A8CC7A" />
            <stop offset="100%" stopColor="#8BB55E" />
          </radialGradient>
          <linearGradient id="islandBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7A6050" />
            <stop offset="100%" stopColor="#4A3828" />
          </linearGradient>
          <radialGradient id="grassRim" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#E8FFB0" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#A8CC7A" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </motion.div>
  )
}

// ─── Falling sakura petals ────────────────────────────────────────────────────
function SakuraPetals({ visible }) {
  const petals = useRef(
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      duration: randomBetween(6, 12),
      delay: Math.random() * 8,
      size: randomBetween(6, 14),
      drift: randomBetween(-80, 80),
    }))
  ).current

  return (
    <motion.div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{ zIndex: 7 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 1.5 }}
    >
      {petals.map(p => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: '-20px',
            width: p.size,
            height: p.size * 0.6,
            background: `radial-gradient(ellipse, #FFB7C5 0%, #FF8FAB 100%)`,
            borderRadius: '50% 0 50% 0',
            animation: `petal-fall ${p.duration}s ${p.delay}s linear infinite`,
            '--drift': `${p.drift}px`,
          }}
        />
      ))}
    </motion.div>
  )
}

// ─── Welcome text ─────────────────────────────────────────────────────────────
function WelcomeText({ phase, onCTA }) {
  const show = phase === 'welcome' || phase === 'done'

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="absolute pointer-events-none"
          style={{
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 30,
            textAlign: 'center',
            width: '90vw',
            maxWidth: 640,
          }}
          exit={{ opacity: 0 }}
        >
          <motion.h1
            className="font-display font-black text-white mb-3"
            style={{ fontSize: 'clamp(28px, 5vw, 52px)', letterSpacing: '-0.02em', textShadow: '0 0 40px #FFB7C566' }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            Hi, I'm Niva Rani Deka
          </motion.h1>

          <motion.p
            className="text-[#C9B8FF] font-body mb-8"
            style={{ fontSize: 'clamp(14px, 2.2vw, 20px)' }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            AI Engineer · ML Researcher · Full-Stack Developer
          </motion.p>

          <motion.button
            className="pointer-events-auto px-8 py-4 rounded-full font-body font-medium text-white"
            style={{
              background: 'linear-gradient(135deg, #FFB7C5, #E8739A)',
              boxShadow: '0 0 32px #FFB7C566, 0 4px 20px rgba(0,0,0,0.3)',
              fontSize: 16,
              letterSpacing: '0.02em',
            }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.06, boxShadow: '0 0 48px #FFB7C588, 0 4px 24px rgba(0,0,0,0.3)' }}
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
      className="fixed top-6 right-6 z-50 px-4 py-2 rounded-full font-body text-sm text-white/70 border border-white/20"
      style={{ background: 'rgba(13, 10, 30, 0.5)', backdropFilter: 'blur(8px)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      whileHover={{ opacity: 1, color: '#fff', borderColor: 'rgba(255,255,255,0.5)' }}
      onClick={onSkip}
    >
      Skip →
    </motion.button>
  )
}

// ─── Nova wrapper (fades in during Scene 3) ───────────────────────────────────
function NovaIntro({ visible, animationName }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: '50%',
        bottom: '14%',
        transform: 'translateX(-50%)',
        width: 'min(320px, 55vw)',
        height: 'min(480px, 70vh)',
        zIndex: 15,
      }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <NovaCanvas animationName={animationName} />
    </motion.div>
  )
}

// ─── Main IntroSequence ───────────────────────────────────────────────────────
/*
  Phases:
    'void'       → black, no stars
    'star'       → star field + pulsing center star
    'exploding'  → star bursts, particles scatter
    'converging' → particles fly inward, Nova fades in
    'world'      → aurora bg, petals, island, Nova idle
    'welcome'    → nova_wave, text, CTA
    'done'       → completed (unmounts self)
*/
export default function IntroSequence() {
  const { setIntroComplete } = useIntro()
  const [phase, setPhase] = useState('void')
  const [showFlash, setShowFlash] = useState(false)
  const [novaVisible, setNovaVisible] = useState(false)
  const [novaAnim, setNovaAnim] = useState('nova_idle')
  const tlRef = useRef(null)

  const complete = useCallback(() => {
    setIntroComplete(true)
  }, [setIntroComplete])

  const skip = useCallback(() => {
    gsap.killTweensOf('*')
    tlRef.current?.kill()
    setIntroComplete(true)
  }, [setIntroComplete])

  useEffect(() => {
    const tl = gsap.timeline()
    tlRef.current = tl

    // Scene 1 — void → star
    tl.call(() => setPhase('star'), [], T.STARS_IN)

    // Scene 2 — explode
    tl.call(() => {
      setPhase('exploding')
    }, [], T.EXPLOSION)

    tl.call(() => {
      setShowFlash(true)
      setTimeout(() => setShowFlash(false), 600)
    }, [], T.EXPLOSION_PEAK)

    // Scene 3 — converge + Nova fade in
    tl.call(() => setPhase('converging'), [], T.CONVERGE)
    tl.call(() => setNovaVisible(true), [], T.NOVA_FADE_IN)

    // Scene 4 — world reveals
    tl.call(() => setPhase('world'), [], T.WORLD_REVEAL)

    // Scene 5 — wave + text
    tl.call(() => {
      setNovaAnim('nova_wave')
      setPhase('welcome')
    }, [], T.WAVE_START)

    return () => tl.kill()
  }, [])

  return (
    <div
      className="fixed inset-0 overflow-hidden"
      style={{ background: '#0D0A1E', zIndex: 1000 }}
    >
      {/* Layer 1: aurora bg */}
      <div
        className="absolute inset-0"
        style={{ background: '#0D0A1E', zIndex: 0 }}
      />
      <AuroraBackground visible={phase === 'world' || phase === 'welcome'} />

      {/* Layer 2: star field */}
      <StarField visible={phase !== 'void'} />

      {/* Layer 3: center star */}
      <CenterStar phase={phase} />

      {/* Layer 4: particles (2D canvas) */}
      {(phase === 'exploding' || phase === 'converging') && (
        <ParticleCanvas phase={phase} />
      )}

      {/* Layer 5: white flash */}
      <FlashOverlay visible={showFlash} />

      {/* Layer 6: Nova 3D */}
      <NovaIntro
        visible={novaVisible}
        animationName={novaAnim}
      />

      {/* Layer 7: floating island */}
      <FloatingIsland visible={phase === 'world' || phase === 'welcome'} />

      {/* Layer 8: sakura petals */}
      <SakuraPetals visible={phase === 'world' || phase === 'welcome'} />

      {/* Layer 9: welcome text + CTA */}
      <WelcomeText phase={phase} onCTA={complete} />

      {/* Skip button — always on top */}
      <SkipButton onSkip={skip} />
    </div>
  )
}