# Repository Guidelines

## Project Overview

Sabi website is a Vite + React single-page landing site for the Sabi Rust coding-agent harness. The page explains the product as a small, inspectable agent loop: provider input, tool calls, approvals, diffs, and append-only session events.

## Architecture & Data Flow

- `src/main.tsx` mounts `src/App.tsx` into `#root`; there is no router or server-side rendering layer.
- `src/App.tsx` composes the page in order: `SmoothScrollProvider`, `PreloadOverlay`, `HeroVideoScrub`, `Navigation`, then the content sections.
- Runtime behavior is DOM/scroll-driven rather than store-driven. Components use local refs/state plus GSAP `ScrollTrigger`; there is no global state store.
- `SmoothScrollProvider` wires Lenis smooth scrolling into GSAP unless `prefers-reduced-motion` is enabled.
- `HeroVideoScrub` maps hero scroll progress to `/assets/copper-flow.mp4` frame drawing on a canvas, with static image fallback for mobile/reduced motion/reduced data.
- Content sections own their arrays/copy locally and animate with the same pattern: `useRef`, `gsap.context`, `gsap.matchMedia`, reduced-motion immediate `gsap.set` fallback, cleanup via `ctx.revert()`.

## Key Directories

- `src/components/`: shared runtime components such as navigation, preload overlay, smooth scrolling, and hero video scrub.
- `src/sections/`: page narrative sections (`HeroSection`, `PhilosophySection`, `PreloadSection`, `FeaturesSection`, `FeaturesKeptSection`, `Footer`).
- `src/components/ui/`: shadcn/Radix generated UI primitives; currently ignored by ESLint and not part of the active page flow.
- `src/shaders/`: shader strings for legacy/unused glass scene components.
- `public/assets/`: deployed media (`copper-patina.jpg`, `copper-flow.mp4`, favicon source imagery, extra image assets).
- `public/fonts/`: bundled `Geist-Variable.woff2` used by global CSS.
- `docs/`: product/reference notes for the Sabi agent narrative.

## Development Commands

Use npm unless changing the package-manager strategy; both npm and pnpm lockfiles currently exist.

```bash
npm run dev      # Vite dev server, default port 3000
npm run build    # TypeScript project build, then Vite production build
npm run lint     # ESLint flat config
npm run preview  # Preview the production build locally
```

There is no `test` or `coverage` script.

## Code Conventions & Common Patterns

- Use TypeScript React function components with local constants/arrays near the component that renders them.
- Prefer existing utility classes and global CSS tokens from `src/index.css`: `section-shell`, `two-column`, `terminal-card`, `display-title`, `body-copy`, `eyebrow`, `nav-shell`, `nav-link`.
- Theme colors are CSS variables in `src/index.css` (`--ink`, `--parchment`, `--copper`, `--patina`, etc.). Reuse them instead of introducing parallel palettes.
- Motion code should honor reduced motion. Follow the existing `gsap.matchMedia()` pattern and return cleanup functions.
- Keep Lenis and ScrollTrigger coordinated through `SmoothScrollProvider`; do not add separate scroll engines.
- Use the `@/` alias for source imports (`@` maps to `src`). Relative imports are also used for nearby sections/components.
- Static public assets are referenced with root paths such as `/assets/copper-patina.jpg` and `/favicon.ico` in source HTML/CSS/JS.
- Generated or unused scaffold files exist (`src/pages/Home.tsx`, `src/App.css`, some 3D/shader components). Confirm reachability from `src/App.tsx` before modifying them.

## Important Files

- `index.html`: document shell, title/description, image preload, favicon links, Google Font preconnects, and `/src/main.tsx` script.
- `src/main.tsx`: React entry point.
- `src/App.tsx`: active page composition and section order.
- `src/index.css`: global font face, Tailwind layers, design tokens, shared component classes, responsive rules, reduced-motion override.
- `src/components/SmoothScrollProvider.tsx`: Lenis + GSAP ticker bridge.
- `src/components/HeroVideoScrub.tsx`: hero background video/canvas/static fallback behavior.
- `src/components/Navigation.tsx`: fixed nav visibility and smooth-scroll anchors.
- `src/sections/PreloadSection.tsx`: project-focused receipt/agent-loop section using the patina image.
- `vite.config.ts`: Vite plugins, `base: './'`, dev port, and `@` alias.
- `eslint.config.js`: ESLint flat config and ignored generated UI files.
- `tailwind.config.js` / `postcss.config.js`: Tailwind v3 and PostCSS setup.

## Runtime/Tooling Preferences

- Runtime: Node-based Vite app. `info.md` documents Node 20 as the baseline.
- Build: Vite 7 + React plugin; `vite.config.ts` uses `base: './'` for static GitHub Pages deployment.
- TypeScript: strict, no emit, project references (`tsconfig.json` -> `tsconfig.app.json`, `tsconfig.node.json`).
- Styling: Tailwind v3 plus handcrafted global CSS in `src/index.css`; class-based dark mode is configured but the active site is visually dark by default.
- Package management: npm commands are currently safe because `package-lock.json` exists; pnpm files also exist, so avoid casually updating both lockfiles unless intentionally standardizing.
- Deployment: GitHub Pages should be deployed from GitHub Actions on `master`, not by maintaining a separate `gh-pages` source branch.

## Testing & QA

- No first-party test framework, test files, or coverage thresholds are configured.
- For non-trivial changes, run at least:

```bash
npm run build
npm run lint
```

- For visual/interaction work, also run the dev server and inspect responsive viewports manually, especially mobile around `390x844` and desktop around `1400x800`.
- Verify reduced-motion/mobile paths when touching GSAP, Lenis, or hero video behavior.
- Treat `dist/` as generated output; do not hand-edit build artifacts.
