import { createContext, createElement, useContext, useMemo, type ReactNode, type CSSProperties, type ElementType } from 'react'
import { brands, type BrandConfig, type BrandId } from '../brands'

const BrandContext = createContext<BrandConfig | null>(null)

export interface BrandProviderProps {
  brand: BrandId
  children: ReactNode
  /** Wrapper element. Defaults to `div`. */
  as?: ElementType
  /** Optional className for the wrapper. */
  className?: string
  /** Optional style merged with the brand CSS variables. */
  style?: CSSProperties
}

export function BrandProvider({
  brand,
  children,
  as = 'div',
  className,
  style,
}: BrandProviderProps) {
  const config = brands[brand]
  if (!config) {
    throw new Error(
      `[brand-kit] Unknown brand "${brand}". Registered: ${Object.keys(brands).join(', ')}`
    )
  }

  const cssVars = useMemo<CSSProperties>(
    () => ({
      ['--brand-color-primary' as string]: config.colors.primary,
      ['--brand-color-primary-dark' as string]: config.colors.primaryDark,
      ['--brand-color-primary-light' as string]: config.colors.primaryLight,
      ['--brand-color-text' as string]: config.colors.text,
      ['--brand-color-text-muted' as string]: config.colors.textMuted,
      ['--brand-color-bg' as string]: config.colors.bg,
      ['--brand-color-bg-surface' as string]: config.colors.bgSurface,
      ['--brand-color-border' as string]: config.colors.border,
      ['--brand-color-accent' as string]: config.colors.accent ?? config.colors.primary,
      ['--brand-font-sans' as string]: config.typography.sans,
      ['--brand-font-mono' as string]: config.typography.mono,
      ['--brand-font-serif' as string]: config.typography.serif ?? config.typography.sans,
      ...style,
    }),
    [config, style]
  )

  return (
    <BrandContext.Provider value={config}>
      {createElement(as, { className, style: cssVars }, children)}
    </BrandContext.Provider>
  )
}

export function useBrand(): BrandConfig {
  const ctx = useContext(BrandContext)
  if (!ctx) {
    throw new Error(
      '[brand-kit] useBrand() must be used inside a <BrandProvider>. Wrap your app root.'
    )
  }
  return ctx
}
