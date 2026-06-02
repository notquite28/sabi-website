import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const mm = gsap.matchMedia()
    mm.add(
      {
        reduceMotion: '(prefers-reduced-motion: reduce)',
        motion: '(prefers-reduced-motion: no-preference)',
      },
      (context) => {
        if (context.conditions?.reduceMotion) {
          gsap.set('.philosophy-reveal', { autoAlpha: 1, y: 0 })
          return undefined
        }

        const ctx = gsap.context(() => {
          gsap.fromTo(
            '.philosophy-reveal',
            { autoAlpha: 0, y: 42 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              ease: 'power3.out',
              stagger: 0.12,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 70%',
                toggleActions: 'play none none reverse',
              },
            }
          )
        }, sectionRef)

        return () => ctx.revert()
      },
      sectionRef
    )

    return () => mm.revert()
  }, [])

  return (
    <section ref={sectionRef} id="philosophy" className="relative z-10 bg-black" aria-labelledby="philosophy-title">
      <div className="section-shell two-column min-h-screen items-center">
        <div>
          <p className="philosophy-reveal font-script mb-4 text-[clamp(2.6rem,8vw,8rem)] leading-none text-[var(--copper)] opacity-80">錆</p>
          <p className="philosophy-reveal shimmer-text text-[clamp(2.3rem,7vw,7rem)] leading-none">WABI-SABI</p>
        </div>

        <div className="philosophy-reveal terminal-card p-6 sm:p-8">
          <p className="eyebrow mb-5">Visible seams, not magic</p>
          <h2 id="philosophy-title" className="display-title mb-6 text-[clamp(2rem,5vw,4.5rem)]">
            Boring machinery you can inspect at 3 AM.
          </h2>
          <div className="body-copy space-y-5">
            <p>
              Sabi borrows the wabi-sabi idea only where it helps: imperfect, small, and honest about its seams. The point is not mystique. The point is knowing exactly what happened when a model touched your project.
            </p>
            <p>
              The harness stays linear by design: messages, tool schemas, provider response, tool calls, approvals, diffs, appended results. No branching session trees, extension runtime, package marketplace, or committee of subagents near your dotfiles.
            </p>
            <p className="border-l border-[var(--copper)] pl-4 text-[var(--parchment)]">
              Learn the behavior; do not rebuild the spaceship.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
