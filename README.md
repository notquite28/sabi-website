# Sabi Website

Single-page Vite + React landing site for the Sabi Rust coding-agent harness.

The site is intentionally small: one React entry point, handcrafted sections, GSAP scroll animation, Lenis smooth scrolling, and static media from `public/`.

## Commands

Use pnpm only.

```bash
pnpm install
pnpm run dev
pnpm run build
pnpm run lint
pnpm run preview
```

There is no test suite configured. For non-trivial changes, run `pnpm run build` and `pnpm run lint`.

## Structure

- `src/main.tsx`: React entry point.
- `src/App.tsx`: active page composition.
- `src/components/`: runtime components such as navigation, preload overlay, smooth scrolling, and hero video scrub.
- `src/sections/`: page sections rendered by `App.tsx`.
- `src/index.css`: Tailwind layers, design tokens, shared classes, and responsive rules.
- `public/assets/`: deployed media used by the app.
- `public/fonts/`: bundled Geist font.

## Notes For Agents

- There is no router, SSR layer, shadcn component library, Three.js scene, or global store.
- Do not reintroduce generated UI scaffolds unless the site actually needs them.
- Static public assets should use `import.meta.env.BASE_URL` in source code when constructed in JS/TS.
- `dist/` and `node_modules/` are generated and ignored.
