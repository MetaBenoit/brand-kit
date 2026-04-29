# @metabenoit/brand-kit

Shared design system for MetaBenoit apps. One source of truth for logos, typography, color, and the punctuation rules that make brand voice consistent across every surface.

## What's in v0.1

- **`<BrandProvider brand="ires">`**: wraps the app, injects CSS variables for color and type
- **`<LogoMark />` and `<LogoLockup />`**: brand-aware logo components (raster in v0.1; vector planned for v0.2)
- **`<BodyText>` and `<Headline>`**: punctuation-aware typography components
- **Color, type, spacing, radii tokens**: exported as TS objects + CSS variables
- **Reset stylesheet**: opinionated, brand-neutral

## Install

```bash
npm install @metabenoit/brand-kit
```

## Usage

```tsx
// src/main.tsx
import { BrandProvider } from '@metabenoit/brand-kit'
import '@metabenoit/brand-kit/styles/reset.css'

createRoot(document.getElementById('root')!).render(
  <BrandProvider brand="ires">
    <App />
  </BrandProvider>
)

// src/components/Hero.tsx
import { LogoLockup, Headline, BodyText } from '@metabenoit/brand-kit'

export function Hero() {
  return (
    <section>
      <LogoLockup height={64} />
      <Headline>A home that fits the life you're moving toward</Headline>
      <BodyText>
        We don't list everything. We listen first; then surface what matches.
      </BodyText>
    </section>
  )
}
```

The dev wrote `you're` with a straight apostrophe; the component renders `you’re`. The dev wrote `everything.` followed by `We listen`; `text-wrap: pretty` keeps the line from orphaning. Punctuation hygiene is enforced at the component contract, not at code review.

## Punctuation rules

`BodyText` and `Headline` apply these on render. Pass `escape={true}` to opt out.

| Input | Output | Why |
|-------|--------|-----|
| `—` (em-dash) | `: ` | Universal Vault rule: no em dashes anywhere |
| `...` | `…` | Single ellipsis glyph |
| ` -- ` | ` – ` | En-dash for ranges/connections |
| `"foo"` | `“foo”` | Curly quotes |
| `'foo'` / `it's` | `‘foo’` / `it’s` | Curly singles + apostrophes |

## Brands registered

- `ires`: IRES Thailand (magenta `#de0372`, Geist sans)

To add a new brand: create `src/brands/<name>.ts`, register in `src/brands/index.ts`, copy assets to `src/assets/<name>/`. Bump minor version.

## Updating the kit

1. Make changes (edit a brand config, tweak a component, add a token)
2. Run `npx changeset` to write a release note
3. Merge to `main`
4. The release workflow opens a "Version Packages" PR
5. Merging that PR publishes to npm

Consuming apps bump `@metabenoit/brand-kit` in their `package.json` to pick up the new version. CI in each app verifies the integration.

## Roadmap

- **v0.2**: vector logo SVGs (replace raster), `<Eyebrow>` and `<Caption>` components
- **v0.3**: motion primitives (respects `prefers-reduced-motion`), brand-aware buttons
- **v0.4**: form input components (Input, Select, Checkbox) with brand styling
- **v0.5**: icon set or wrapper around Phosphor/Radix

## Local development

```bash
npm install
npm run build       # tsup build to dist/
npm run dev         # tsup watch
npm run typecheck   # tsc --noEmit
```

## Tradeoffs (transparent)

- **Raster logos in v0.1**: real SVG vectorization is real work; v0.1 ships the existing PNG/JPG bundled as data URIs. First paint is local. Vector swap is a single-file change in `src/brands/ires.ts`.
- **No eslint yet**: lint script absent intentionally; arrives in v0.2 with the broader code-style sweep.
- **Public npm**: the IRES logo is already on the public website; nothing in this kit is secret. Public registry is simpler for CI.
