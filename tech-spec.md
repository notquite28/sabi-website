# Sabi Showcase — Technical Specification

## Dependencies

### Core Framework
| Package | Version | Purpose |
|---------|---------|---------|
| react | ^19.0.0 | UI framework |
| react-dom | ^19.0.0 | React DOM renderer |
| vite | ^6.3.0 | Build tool |
| @vitejs/plugin-react | ^4.4.0 | Vite React plugin |

### TypeScript & Tooling
| Package | Version | Purpose |
|---------|---------|---------|
| typescript | ^5.8.0 | Type safety |
| @types/react | ^19.0.0 | React type definitions |
| @types/react-dom | ^19.0.0 | React DOM type definitions |
| @types/three | ^0.175.0 | Three.js type definitions |

### 3D / WebGL
| Package | Version | Purpose |
|---------|---------|---------|
| three | ^0.175.0 | Core 3D engine for hero particles and glass sphere |
| @react-three/fiber | ^9.0.0 | React renderer for Three.js (glass sphere section) |
| @react-three/drei | ^10.0.0 | R3F helpers — Environment, MeshTransmissionMaterial, shaderMaterial |

### Animation
| Package | Version | Purpose |
|---------|---------|---------|
| gsap | ^3.12.0 | Core animation engine — timelines, tweens, ScrollTrigger |
| lenis | ^1.3.0 | Smooth momentum scrolling with inertia |

### Fonts
| Package | Version | Purpose |
|---------|---------|---------|
| geist | ^1.4.0 | Geist Sans font family (display + body) |

> **Note:** Pacifico (handwritten script) loaded via Google Fonts CDN — no npm package needed.

### Utilities
| Package | Version | Purpose |
|---------|---------|---------|
| imagesloaded | ^5.0.0 | Detect image load completion before scroll triggers init |

---

## Component Inventory

### Layout
| Component | Source | Notes |
|-----------|--------|-------|
| Navigation | Custom | Sticky transparent header, z-index above all layers |
| Footer | Custom | Minimal text-only |
| SmoothScrollProvider | Custom | Lenis init + GSAP sync wrapper, placed at app root |

### Sections
| Component | Source | Notes |
|-----------|--------|-------|
| HeroSection | Custom | Hosts the fixed Three.js canvas + DOM text overlay |
| PhilosophySection | Custom | Pure CSS shimmer typography |
| FeaturesSection | Custom | Sticky 300vh container housing R3F Canvas + overlay text |
| ChangelogSection | Custom | Horizontal SVG timeline with GSAP ScrollTrigger |

### 3D Effects (Reusable Components)
| Component | Source | Notes |
|-----------|--------|-------|
| ObsidianDust | Custom — imperative Three.js | NOT R3F. Owns canvas, scene, camera, 25 particle clouds. Exposes scroll progress setter. |
| GlassMorphSphere | Custom — R3F | Uses drei `shaderMaterial` for wobble+refraction shaders. Reads scrollProgress from parent. |
| WaveBackdrop | Custom — R3F | Backdrop plane behind sphere with sine-wave shader for refraction visuals. |

### Reusable Elements
| Component | Source | Notes |
|-----------|--------|-------|
| ShimmerText | Custom | CSS-only gradient animation component |
| TimelineNode | Custom | Positioned item in changelog timeline with elastic snap animation |

---

## Animation Implementation

| Animation | Library | Approach | Complexity |
|-----------|---------|----------|------------|
| **Obsidian Dust particles** — 25 additive-blended point clouds, mouse look-sway, per-cloud rotation | Three.js (imperative) | 🔒 Non-degradable. Raw Three.js — BufferGeometry, Points, PointsMaterial, manual rAF loop. Camera Z driven by scroll: `5 → -2`. Mouse X/Y lerped for clouds.rotation. | **High** |
| **Glass sphere vertex morph** — scroll-driven geometry displacement via custom vertex shader | @react-three/fiber + drei shaderMaterial | 🔒 Non-degradable. Custom GLSL vertex shader: `uTime`, `uSpeed`, `uAmplitude`, `uMorphProgress`. `uMorphProgress` scrubbed 0→1 from scroll. `rotateY` helper in shader. | **High** |
| **Glass sphere refraction** — physical glass look via custom fragment shader | @react-three/fiber + drei shaderMaterial | 🔒 Non-degradable. Custom GLSL fragment: Fresnel term, simplex noise color blend, opacity driven by fresnel. Uniforms: `uRefraction`, `uColor1`, `uColor2`, `uOpacity`. | **High** |
| **Changelog SVG path draw** — strokeDashoffset scrubbed from totalLength → 0 | GSAP ScrollTrigger | `strokeDasharray` and `strokeDashoffset` both initialized to `pathLength`, scrubbed to 0. Tied to ScrollTrigger start/end. | **Medium** |
| **Changelog horizontal scroll** — SVG container translated horizontally on vertical scroll | GSAP ScrollTrigger | `gsap.fromTo` on SVG element: `x: 0 → x: '-50%'`. Scrubbed to wrapper scroll range. | **Medium** |
| **Changelog item snap** — elastic scale-in for timeline nodes as they cross viewport | GSAP ScrollTrigger | Per-item `gsap.timeline` with `toggleActions: 'play reverse play reverse'`. `scale: 0 → 1` with `ease: 'elastic.out(1, 0.5)'`. | **Medium** |
| **Shimmer text gradient sweep** — moving linear-gradient background-clip | Pure CSS | `background-clip: text` with `linear-gradient(90deg, #eeeee0, #ffbb1c, #eeeee0)`. `animation: shimmer-sweep 4s linear infinite`. | **Low** |
| **Wave backdrop** — undulating sine wave plane behind glass sphere | @react-three/fiber + custom shader | PlaneGeometry at Z=-3 with fragment shader: `sin(uv.x * π + uTime * 0.5) * 0.1`. Colors: Deep Amber → Obsidian mix. | **Medium** |
| **Nav opacity on scroll** — subtle fade as user leaves hero | GSAP ScrollTrigger | ScrollTrigger watches hero exit, fades nav to near-transparent. | **Low** |
| **Features text overlays** — fade in/out as sphere morphs | GSAP ScrollTrigger | Staggered reveals tied to scroll progress brackets within the 300vh sticky container. | **Low** |

---

## State & Logic Plan

### Lenis ↔ GSAP Scroll Sync
A critical global integration. Lenis must own the scroll loop, and GSAP's `ScrollTrigger` must read from Lenis's virtual scroll position. Architecture:

- **SmoothScrollProvider** initializes Lenis at app root with `lerp: 0.1`
- On every Lenis `scroll` event, call `ScrollTrigger.update()`
- Connect GSAP's ticker to Lenis's `raf` method: `gsap.ticker.add((time) => lenis.raf(time * 1000))`
- Disable GSAP's lag smoothing: `gsap.ticker.lagSmoothing(0)`
- This provider wraps all section components

### Hero: Scroll-Driven Camera (Bridge Pattern)
The ObsidianDust effect is imperative Three.js (not R3F) — it cannot participate in React's render cycle naturally. Bridge architecture:

- **ObsidianDust** component creates a `<canvas>` ref and initializes raw Three.js in `useEffect`
- Exposes a `setScrollProgress(normalizedValue: number)` method via `useImperativeHandle` or a shared ref
- Parent **HeroSection** creates a GSAP ScrollTrigger with `scrub: true` over a `200vh` tall spacer
- On ScrollTrigger `onUpdate`, the normalized progress `[0, 1]` is passed to ObsidianDust's setter
- This drives `camera.position.z = 5 - progress * 7` (5 → -2)

### Features: Sticky Scroll Architecture
The 300vh container creates scroll space while the R3F canvas stays pinned:

- Outer wrapper: `height: 300vh`, `position: relative`
- Inner sticky container: `position: sticky`, `top: 0`, `height: 100vh`, `overflow: hidden`
- R3F `<Canvas>` fills the sticky container (`style={{ position: 'absolute', inset: 0 }}`)
- GSAP ScrollTrigger on the outer wrapper provides `scrollProgress [0, 1]` to both the GlassMorphSphere (via `useFrame` reading a shared ref) and the overlay text components
- GlassMorphSphere's `uMorphProgress` and `uOpacity` uniforms updated from this progress
- Overlay text elements positioned absolutely within the sticky container, revealed at specific progress thresholds

### Changelog: SVG Path Measurement
SVG path length must be measured after DOM mount before animation init:

- Use `pathEl.getTotalLength()` in a `useLayoutEffect`
- Set initial `strokeDasharray` and `strokeDashoffset` to this value
- Then create the GSAP ScrollTrigger that scrubs to 0
- Without this measurement, the draw animation will not have the correct range

---

## Other Key Decisions

### Raw Three.js for Hero (vs R3F)
The hero particle system uses 25 separate `THREE.Points` objects with `THREE.AdditiveBlending` — this is a high-instance-count, imperative pattern. Using raw Three.js avoids R3F's reconciler overhead for this specific case. The canvas is fixed-position and decoupled from React's component tree. R3F is reserved for the Glass Sphere where React component composition (Environment, material wrappers) provides value.

### Custom Shaders over MeshPhysicalMaterial
The glass sphere uses custom vertex/fragment shaders via `drei`'s `shaderMaterial` rather than Three.js's built-in `MeshPhysicalMaterial` with `transmission`. This gives precise control over the wobble displacement algorithm, the fresnel-based opacity falloff, and the noise-driven internal color mixing — all of which are specified with exact values in the design.

### Performance Budget
- Hero: 25 × 1500 particles = 37,500 points total. Mobile: reduce to 25 × 750 = 18,750.
- Glass sphere: Limit R3F canvas to `dpr={[1, 2]}` and avoid `MeshTransmissionMaterial` (use custom shaderMaterial instead for fewer transmission samples).
- Changelog: Lazy-render timeline nodes. Only create GSAP ScrollTriggers for visible items.
