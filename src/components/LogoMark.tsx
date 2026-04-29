import type { CSSProperties } from 'react'
import { useBrand } from './BrandProvider'

export interface LogoMarkProps {
  /** Pixel size (square). Default 48. */
  size?: number
  /**
   * Visual variant.
   * - `primary`: brand-color mark on transparent (most uses)
   * - `inverse`: white/light mark for dark backgrounds (uses brand.markInverse if set)
   */
  variant?: 'primary' | 'inverse'
  className?: string
  style?: CSSProperties
}

/**
 * Brand mark only (no wordmark). The mark is rendered as an `<img>` against
 * a data-URI bundled at build time — first paint is local, no network call.
 *
 * TODO (v0.2): vectorize the IRES mark to SVG and switch to inline `<svg>`
 * for crisp scaling and `currentColor` recoloring. Tracked in repo issues.
 */
export function LogoMark({ size = 48, variant = 'primary', className, style }: LogoMarkProps) {
  const brand = useBrand()
  const src = variant === 'inverse' && brand.logos.markInverse ? brand.logos.markInverse : brand.logos.mark

  return (
    <img
      src={src}
      alt={`${brand.name} mark`}
      width={size}
      height={size}
      className={className}
      style={{ display: 'block', objectFit: 'contain', ...style }}
    />
  )
}
