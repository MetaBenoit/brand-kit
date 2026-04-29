/**
 * Punctuation normalization engine.
 *
 * Encodes Ben's typographic rules so every consumer gets them automatically:
 *   - No em-dashes anywhere (universal Vault rule). They become colons.
 *   - Smart quotes: straight " ' become curly “ ” ‘ ’ based on context.
 *   - Triple-dot becomes a single ellipsis glyph.
 *   - Double-hyphen becomes an en-dash (range/connection).
 *
 * The rules are deliberately conservative. When in doubt, leave input alone.
 * Consumers can opt out per call with `escape: true` on BodyText/Headline.
 */

export interface NormalizeOptions {
  /** When true, return the input unchanged. Useful for code, user input echoes, etc. */
  escape?: boolean
  /** What to substitute em-dashes with. Default `: ` (colon + space). */
  emDashReplacement?: string
}

const ELLIPSIS = '…'
const EN_DASH = '–'
const LEFT_DOUBLE = '“'
const RIGHT_DOUBLE = '”'
const LEFT_SINGLE = '‘'
const RIGHT_SINGLE = '’'

export function normalize(input: string, options: NormalizeOptions = {}): string {
  if (options.escape) return input

  let out = input

  // Em-dash to colon. Strip surrounding spaces so " - " produces "X: Y" cleanly.
  const emDashRepl = options.emDashReplacement ?? ': '
  out = out.replace(/\s*—\s*/g, emDashRepl)

  // Triple dot to single ellipsis glyph.
  out = out.replace(/\.{3}/g, ELLIPSIS)

  // Double-hyphen to en-dash (range/connection).
  out = out.replace(/(\w)--(\w)/g, `$1${EN_DASH}$2`)
  out = out.replace(/\s--\s/g, ` ${EN_DASH} `)

  // Smart double quotes: opening after start/whitespace/open-bracket, closing otherwise.
  out = out.replace(/(^|[\s(\[{])"/g, `$1${LEFT_DOUBLE}`)
  out = out.replace(/"/g, RIGHT_DOUBLE)

  // Smart single quotes / apostrophe.
  // Apostrophe inside a word (don't, it's, ’90s).
  out = out.replace(/(\w)'(\w)/g, `$1${RIGHT_SINGLE}$2`)
  // Opening single quote after whitespace/start.
  out = out.replace(/(^|[\s(\[{])'/g, `$1${LEFT_SINGLE}`)
  // Anything else closing.
  out = out.replace(/'/g, RIGHT_SINGLE)

  return out
}

/**
 * Normalize a ReactNode children prop. If a single string, transform it.
 * If an array, transform every string element. Other nodes pass through.
 *
 * Kept here (rather than in the components) so the rule engine has one home.
 */
export function normalizeChildren<T>(
  children: T,
  options?: NormalizeOptions
): T {
  if (typeof children === 'string') {
    return normalize(children, options) as T
  }
  if (Array.isArray(children)) {
    return children.map((child) =>
      typeof child === 'string' ? normalize(child, options) : child
    ) as T
  }
  return children
}
