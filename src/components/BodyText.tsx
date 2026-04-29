import type { CSSProperties, HTMLAttributes, ReactNode } from 'react'
import { normalizeChildren, type NormalizeOptions } from '../typography/normalize'

export interface BodyTextProps extends Omit<HTMLAttributes<HTMLParagraphElement>, 'children'> {
  children: ReactNode
  /** Disable punctuation normalization (e.g., for code, user echoes, CMS-author intent). */
  escape?: boolean
  /** Override what em-dashes become. Default `: `. */
  emDashReplacement?: NormalizeOptions['emDashReplacement']
  /** Render as a different element (e.g., `span` inside other prose). */
  as?: 'p' | 'span' | 'div'
  style?: CSSProperties
}

/**
 * Body paragraph with the brand's punctuation contract applied automatically.
 * Adds `text-wrap: pretty` for orphan/widow control where supported.
 */
export function BodyText({
  children,
  escape,
  emDashReplacement,
  as: As = 'p',
  style,
  ...rest
}: BodyTextProps) {
  const normalized = normalizeChildren(children, { escape, emDashReplacement })
  return (
    <As
      style={{
        textWrap: 'pretty',
        fontFamily: 'var(--brand-font-sans, system-ui, sans-serif)',
        color: 'var(--brand-color-text, #1a1a1a)',
        lineHeight: 1.6,
        margin: 0,
        ...style,
      }}
      {...rest}
    >
      {normalized}
    </As>
  )
}
