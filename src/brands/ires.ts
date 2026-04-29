import type { BrandConfig } from './types'
import logoMark from '../assets/ires/logo-mark.png'
import logoMarkInverse from '../assets/ires/logo-mark-inverse.png'
import logoLockup from '../assets/ires/logo-lockup.jpg'

export const ires: BrandConfig = {
  id: 'ires',
  name: 'IRES Thailand',
  colors: {
    primary: '#de0372',
    primaryDark: '#a8025a',
    primaryLight: '#e84a93',
    text: '#1a1a1a',
    textMuted: '#5a5a5a',
    bg: '#ffffff',
    bgSurface: '#f7f7f8',
    border: '#e5e5e7',
    accent: '#4a9e6b',
  },
  typography: {
    sans: '"Geist", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    mono: '"Geist Mono", "JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace',
  },
  logos: {
    mark: logoMark,
    lockup: logoLockup,
    markInverse: logoMarkInverse,
  },
}
