/**
 * NIVA PORTFOLIO — Framer Motion Variants
 * All reusable animation variants in one place.
 */
import { EASE_CINEMATIC, EASE_SPRING, EASE_SMOOTH, DURATION, STAGGER } from './easing'

/* ── Fade Up — standard section element reveal ── */
export const fadeUp = {
  hidden:  { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.reveal, ease: EASE_CINEMATIC },
  },
}

export const fadeUpSlow = {
  hidden:  { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.hero, ease: EASE_CINEMATIC },
  },
}

/* ── Fade In — pure opacity ── */
export const fadeIn = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: DURATION.reveal, ease: EASE_SMOOTH },
  },
}

/* ── Fade Left / Right ── */
export const fadeLeft = {
  hidden:  { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: DURATION.reveal, ease: EASE_CINEMATIC },
  },
}

export const fadeRight = {
  hidden:  { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: DURATION.reveal, ease: EASE_CINEMATIC },
  },
}

/* ── Scale In ── */
export const scaleIn = {
  hidden:  { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: DURATION.reveal, ease: EASE_SPRING },
  },
}

/* ── Stagger Container ── */
export const staggerContainer = (staggerChildren = STAGGER.normal, delayChildren = 0) => ({
  hidden:  {},
  visible: {
    transition: { staggerChildren, delayChildren },
  },
})

/* ── Stagger Item (used inside staggerContainer) ── */
export const staggerItem = {
  hidden:  { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.reveal, ease: EASE_CINEMATIC },
  },
}

/* ── Card Hover ── */
export const cardHover = {
  rest:  { scale: 1,    y: 0,   transition: { duration: DURATION.fast, ease: EASE_SMOOTH } },
  hover: { scale: 1.03, y: -4,  transition: { duration: DURATION.fast, ease: EASE_SMOOTH } },
}

/* ── Button Hover ── */
export const buttonHover = {
  rest:  { scale: 1 },
  hover: { scale: 1.05, transition: { duration: DURATION.instant, ease: EASE_SPRING } },
  tap:   { scale: 0.97 },
}

/* ── Skill Node Hover ── */
export const skillNodeHover = {
  rest:  { scale: 1,    boxShadow: '0 0 0px rgba(255,183,197,0)' },
  hover: {
    scale: 1.15,
    boxShadow: '0 0 30px rgba(255,183,197,0.5), 0 0 60px rgba(168,240,255,0.2)',
    transition: { duration: DURATION.fast, ease: EASE_SPRING },
  },
}

/* ── Hero Text stagger ── */
export const heroContainer = {
  hidden:  {},
  visible: {
    transition: { staggerChildren: STAGGER.wide, delayChildren: 0.3 },
  },
}

export const heroWord = {
  hidden:  { opacity: 0, y: 80, rotateX: -15 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: DURATION.hero, ease: EASE_CINEMATIC },
  },
}

/* ── Timeline node ── */
export const timelineNode = {
  hidden:  { opacity: 0, x: -30, scale: 0.8 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: DURATION.reveal, ease: EASE_SPRING },
  },
}

/* ── Achievement card ── */
export const achievementCard = {
  hidden:  { opacity: 0, y: 40, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: DURATION.reveal, ease: EASE_CINEMATIC },
  },
}

/* ── Nav link ── */
export const navLink = {
  rest:  { color: 'var(--color-text-muted)' },
  hover: {
    color: 'var(--sakura-pink)',
    transition: { duration: DURATION.fast },
  },
}

/* ── Intro text reveal ── */
export const introText = {
  hidden:  { opacity: 0, y: 30, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: DURATION.slow, ease: EASE_CINEMATIC },
  },
}

export const introContainer = {
  hidden:  {},
  visible: {
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
}
