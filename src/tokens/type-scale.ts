/**
 * Type scale: rem-based, modular, designer-friendly.
 * Pair with line-heights via the `lineHeights` map below.
 */
export const fontSizes = {
  xs: '0.75rem',
  sm: '0.875rem',
  base: '1rem',
  lg: '1.125rem',
  xl: '1.25rem',
  '2xl': '1.5rem',
  '3xl': '1.875rem',
  '4xl': '2.25rem',
  '5xl': '3rem',
  '6xl': '3.75rem',
  '7xl': '4.5rem',
} as const

export const fontWeights = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const

export const lineHeights = {
  /** For display/headlines; tight for impact. */
  tight: 1.1,
  /** For UI text; balanced. */
  snug: 1.3,
  /** For body prose. */
  relaxed: 1.6,
} as const

export const letterSpacings = {
  /** Headlines often want -0.02em for visual tightness. */
  tight: '-0.02em',
  normal: '0',
  /** All-caps eyebrow labels. */
  wide: '0.08em',
} as const

export type FontSize = keyof typeof fontSizes
export type FontWeight = keyof typeof fontWeights
export type LineHeight = keyof typeof lineHeights
export type LetterSpacing = keyof typeof letterSpacings
