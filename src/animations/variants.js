// src/animations/variants.js
// All Framer Motion variants used across the site.
// Core easing: [0.22, 1, 0.36, 1] — used everywhere for cinematic feel.

export const ease = [0.22, 1, 0.36, 1];

// ─── Fade + slide up ──────────────────────────────────────────────────────────
export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease },
  },
};

// ─── Fade in only ─────────────────────────────────────────────────────────────
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.7, ease },
  },
};

// ─── Fade + slide from left ───────────────────────────────────────────────────
export const fadeLeft = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease },
  },
};

// ─── Fade + slide from right ──────────────────────────────────────────────────
export const fadeRight = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease },
  },
};

// ─── Stagger children container ──────────────────────────────────────────────
export const staggerChildren = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.2,
    },
  },
};

// ─── Stagger children container (faster, for skill nodes) ────────────────────
export const staggerFast = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
};

// ─── Card reveal ──────────────────────────────────────────────────────────────
export const cardReveal = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.65, ease },
  },
};

// ─── Scale pop (for achievement cards, tags) ──────────────────────────────────
export const scalePop = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease },
  },
};

// ─── Timeline node reveal ────────────────────────────────────────────────────
export const timelineNode = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease },
  },
};

// ─── Hover scale (whileHover) ────────────────────────────────────────────────
export const hoverScale = {
  scale: 1.03,
  transition: { duration: 0.25, ease },
};

// ─── Hover glow card (whileHover) ────────────────────────────────────────────
export const hoverCard = {
  scale: 1.025,
  y: -4,
  transition: { duration: 0.28, ease },
};

// ─── Tap (whileTap) ───────────────────────────────────────────────────────────
export const tapScale = { scale: 0.97 };

// ─── Section wrapper (whileInView default) ───────────────────────────────────
export const sectionReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease },
  },
};