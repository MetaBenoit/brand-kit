/** 8px base scale; matches industry standard and most design tools. */
export const spacing = {
  '0': '0',
  '1': '4px',
  '2': '8px',
  '3': '12px',
  '4': '16px',
  '5': '24px',
  '6': '32px',
  '7': '48px',
  '8': '64px',
  '9': '96px',
  '10': '128px',
} as const

export type SpacingScale = keyof typeof spacing
