/**
 * 7-stop tonal scale. 500 is canonical, 100 is the lightest usable tint,
 * 900 is the deepest. Used for soft reliefs, embosses, hover states, depth.
 * Skips 400/600 — the 7-stop layout matches Tailwind defaults but trims
 * the rarely-used midtones so the cognitive load on designers stays low.
 */
export interface ColorRamp {
  100: string
  200: string
  300: string
  500: string
  700: string
  800: string
  900: string
}

export interface BrandConfig {
  /** Stable identifier used in <BrandProvider brand="..."> */
  id: string
  /** Human-readable name for accessibility (alt text, aria-label) */
  name: string
  colors: {
    primary: string
    primaryDark: string
    primaryLight: string
    text: string
    textMuted: string
    bg: string
    bgSurface: string
    border: string
    /** Optional brand-specific accents */
    accent?: string
  }
  /**
   * Optional brand-specific tonal ramps. Each named ramp is 7 stops
   * (100/200/300/500/700/800/900). IRES populates magenta/blue/yellow/green
   * to match the Candy palette; other brands populate per their own palette
   * structure. Consumers (CSS generators, Pencil canvas tokens) emit
   * `--bk-{brand}-{ramp}-{stop}` variables when present.
   */
  ramps?: {
    [name: string]: ColorRamp
  }
  typography: {
    sans: string
    mono: string
    /** Optional editorial serif for marketing-only contexts; designer opts in per use */
    serif?: string
  }
  /** Logo asset references resolved at build time via tsup dataurl loader */
  logos: {
    mark: string
    lockup: string
    /** Optional inverse (light-on-dark) variant when separate raster is needed */
    markInverse?: string
  }
}
