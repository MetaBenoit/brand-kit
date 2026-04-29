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
