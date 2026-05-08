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
  ramps: {
    // IRES Candy palette — 7-stop tonal scales, 500 canonical.
    // Source: 03-Clients/IRES/website/design/CANVAS-MAP.md (2026-05-06).
    // primaryDark above (#a8025a) is the semantic dark accent; magenta.700
    // (#B30260) is the Candy palette dark stop. Both intentional.
    magenta: { 100: '#FCE6F0', 200: '#F4A0C4', 300: '#ED4393', 500: '#de0372', 700: '#B30260', 800: '#800145', 900: '#4D012A' },
    blue:    { 100: '#E2F4FB', 200: '#B0DFF2', 300: '#80CDED', 500: '#5BC0EB', 700: '#46A8D2', 800: '#2D7AA0', 900: '#1A4D6B' },
    yellow:  { 100: '#FEF1DD', 200: '#FCD89B', 300: '#F8BD5C', 500: '#F5A623', 700: '#DD9418', 800: '#B07512', 900: '#82540C' },
    green:   { 100: '#E2F0E7', 200: '#B5DBC1', 300: '#84BF99', 500: '#4a9e6b', 700: '#3F8B5C', 800: '#2D6444', 900: '#1B4029' },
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
