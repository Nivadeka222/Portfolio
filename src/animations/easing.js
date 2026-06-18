/** Primary cinematic easing — used for all section reveals */
export const EASE_CINEMATIC = [0.22, 1, 0.36, 1]
/** Spring-like overshoot for playful interactions */
export const EASE_SPRING = [0.34, 1.56, 0.64, 1]
/** Smooth in-out for hovers and micro-interactions */
export const EASE_SMOOTH = [0.4, 0, 0.2, 1]
/** Sharp entry, slow exit — for text reveals */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1]

export const DURATION = {
  instant:   0.15,
  fast:      0.3,
  normal:    0.5,
  reveal:    0.7,
  hero:      1.2,
  slow:      1.8,
  cinematic: 2.4,
}

export const STAGGER = {
  tight:  0.05,
  normal: 0.1,
  loose:  0.15,
  wide:   0.25,
}
