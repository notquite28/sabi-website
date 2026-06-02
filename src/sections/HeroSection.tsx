import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const mm = gsap.matchMedia()
    mm.add(
      {
        reduceMotion: '(prefers-reduced-motion: reduce)',
        desktopMotion: '(min-width: 761px) and (prefers-reduced-motion: no-preference)',
      },
      (context) => {
        if (!context.conditions?.desktopMotion) {
          gsap.set('.hero-reveal', { autoAlpha: 1, y: 0, scale: 1 })
          return undefined
        }

        const ctx = gsap.context(() => {
          gsap.fromTo(
            '.hero-reveal',
            { autoAlpha: 0, y: 28 },
            { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.11 }
          )

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: () => `+=${sectionRef.current?.offsetHeight ?? window.innerHeight}`,
              scrub: true,
            },
          })

          tl.to('.hero-main-copy', { y: () => -window.innerHeight * 0.17, ease: 'none' }, 0)
          tl.to('.hero-main-copy', { autoAlpha: 0, ease: 'none' }, 0.92)
          tl.to('.hero-scroll-hint', { y: () => -window.innerHeight * 0.35, ease: 'none' }, 0.06)
          tl.to('.hero-scroll-hint', { autoAlpha: 0, y: () => -window.innerHeight * 0.5, ease: 'none' }, 0.58)
        }, sectionRef)

        return () => ctx.revert()
      },
      sectionRef
    )

    return () => mm.revert()
  }, [])

  return (
    <section ref={sectionRef} id="hero" className="relative z-[2] h-[100svh] min-h-[620px] overflow-hidden sm:h-screen" aria-labelledby="hero-title">
      <div className="hero-pin sticky top-0 flex h-[100svh] min-h-[620px] items-center justify-center overflow-hidden px-4 text-center pointer-events-none sm:h-screen">
        <div className="hero-main-copy max-w-[1100px]">
          <p className="hero-reveal font-script mb-4 text-[clamp(1.8rem,4vw,3.8rem)] text-[var(--copper)] opacity-80" aria-hidden="true">
            錆
          </p>
          <p className="hero-reveal eyebrow mb-5 justify-center text-[var(--patina)]">Rust-shaped agent harness</p>
          <h1 id="hero-title" className="hero-reveal copper-glow text-[clamp(4.2rem,17vw,16rem)] font-black leading-none tracking-[-0.065em] text-[var(--parchment)]">
            SABI
          </h1>
          <p className="hero-reveal mx-auto mt-6 max-w-[760px] text-[clamp(1.05rem,2.1vw,1.55rem)] font-semibold leading-tight tracking-[-0.025em] text-[var(--parchment)]">
            Lean Rust agent harness. Small loop. Sharp tools. Human approval.
          </p>
          <p className="hero-reveal body-copy mx-auto mt-5 max-w-[680px]">
            A CLI-first coding agent built to expose the machinery: what the model saw, what tool it asked for, what changed on disk, and whether the risky move was approved.
          </p>
          <div className="hero-reveal mt-9 flex flex-wrap items-center justify-center gap-3 text-[0.72rem] uppercase tracking-[0.18em] text-[rgba(232,201,160,0.68)]">
            <span className="terminal-card px-3 py-2">OpenAI-compatible</span>
            <span className="terminal-card px-3 py-2">JSONL sessions</span>
            <span className="terminal-card px-3 py-2">Approvals + diffs</span>
          </div>
        </div>
        <div className="hero-scroll-hint fixed bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-[0.68rem] uppercase tracking-[0.22em] text-[rgba(232,201,160,0.45)]">
          <span>Inspect the loop</span>
          <span className="h-10 w-px bg-gradient-to-b from-[var(--copper)] to-transparent" />
        </div>
      </div>
    </section>
  )
}
