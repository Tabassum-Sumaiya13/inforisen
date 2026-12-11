/** Shared scroll & reveal motion presets for consistent site-wide pacing. */
export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_ONCE = { once: true, margin: "-60px" } as const;

export const SCROLL_SPRING = {
  stiffness: 120,
  damping: 28,
  mass: 0.5,
} as const;
