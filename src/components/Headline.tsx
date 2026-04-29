import type { CSSProperties, HTMLAttributes, ReactNode } from 'react'
import { normalizeChildren, type NormalizeOptions } from '../typography/normalize'

export interface HeadlineProps extends Omit<HTMLAttributes<HTMLHeadingElement>, 'children'> {
  children: ReactNode
  /** Heading level. Default `h1`. */
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  /** Disable punctuation normalization. */
  escape?: boolean
  emDashReplacement?: NormalizeOptions['emDashReplacement']
  style?: CSSProperties
}

/**
 * Headline with the brand's punctuation contract + `text-wrap: balance`
 * for even line lengths (no orphan last word).
 *
 * Default size leans large; consumers override via `style.fontSize` or wrap
 * in their own scale. Brand-kit doesn't pick page-level type scales for you;
 * it makes sure whatever scale you pick is consistent and clean.
 */
export function Headline({
  children,
  as: As = 'h1',
  escape,
  emDashReplacement,
  style,
  ...rest
}: HeadlineProps) {
  const normalized = normalizeChildren(children, { escape, emDashReplacement })
  return (
    <As
      style={{
        textWrap: 'balance',
        fontFamily: 'var(--brand-font-sans, system-ui, sans-serif)',
        color: 'var(--brand-color-text, #1a1a1a)',
        fontWeight: 600,
        letterSpacing: '-0.02em',
        lineHeight: 1.1,
        margin: 0,
        ...style,
      }}
      {...rest}
    >
      {normalized}
    </As>
  )
}
