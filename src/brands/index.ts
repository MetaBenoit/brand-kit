import type { BrandConfig } from './types'
import { ires } from './ires'

/** All registered brands. Add new brands here as they're authored. */
export const brands = {
  ires,
} satisfies Record<string, BrandConfig>

export type BrandId = keyof typeof brands

export { ires }
export type { BrandConfig }
