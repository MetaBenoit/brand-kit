// Components
export { BrandProvider, useBrand } from './components/BrandProvider'
export type { BrandProviderProps } from './components/BrandProvider'

export { LogoMark } from './components/LogoMark'
export type { LogoMarkProps } from './components/LogoMark'

export { LogoLockup } from './components/LogoLockup'
export type { LogoLockupProps } from './components/LogoLockup'

export { BodyText } from './components/BodyText'
export type { BodyTextProps } from './components/BodyText'

export { Headline } from './components/Headline'
export type { HeadlineProps } from './components/Headline'

// Typography utilities (also exposed for advanced use cases)
export { normalize, normalizeChildren } from './typography/normalize'
export type { NormalizeOptions } from './typography/normalize'

// Brand registry
export { brands, ires } from './brands'
export type { BrandConfig, BrandId } from './brands'

// Tokens
export { spacing } from './tokens/spacing'
export type { SpacingScale } from './tokens/spacing'

export { radii } from './tokens/radii'
export type { RadiiScale } from './tokens/radii'

export {
  fontSizes,
  fontWeights,
  lineHeights,
  letterSpacings,
} from './tokens/type-scale'
export type {
  FontSize,
  FontWeight,
  LineHeight,
  LetterSpacing,
} from './tokens/type-scale'
