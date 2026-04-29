import type { CSSProperties } from 'react'
import { useBrand } from './BrandProvider'

export interface LogoLockupProps {
  /** Height in pixels. Width auto-scales. Default 48. */
  height?: number
  className?: string
  style?: CSSProperties
}

/**
 * Mark + wordmark together. For headers, footers, splash screens.
 * Aspect ratio honored automatically; only height is parameterized.
 */
export function LogoLockup({ height = 48, className, style }: LogoLockupProps) {
  const brand = useBrand()

  return (
    <img
      src={brand.logos.lockup}
      alt={`${brand.name} logo`}
      style={{ display: 'block', height, width: 'auto', objectFit: 'contain', ...style }}
      className={className}
    />
  )
}
