import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const patinaImage = `${import.meta.env.BASE_URL}assets/copper-patina.jpg`

export default function PreloadSection() {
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
          gsap.set('.preload-reveal', { autoAlpha: 1, y: 0, scale: 1 })
          return undefined
        }

        const ctx = gsap.context(() => {
          gsap.fromTo(
            '.preload-reveal',
            { autoAlpha: 0, y: 32 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              ease: 'power3.out',
              stagger: 0.08,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 75%',
                toggleActions: 'play none none reverse',
              },
            }
          )

          gsap.fromTo(
            '.preload-image',
            { scale: 1.04 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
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
    <section ref={sectionRef} className="relative z-10 bg-black" aria-labelledby="preload-title">
      <div className="section-shell py-12 sm:py-16">
        <div className="preload-reveal terminal-card overflow-hidden">
          <div className="grid md:grid-cols-[1.15fr_0.85fr]">
            <div className="relative min-h-[280px] overflow-hidden md:min-h-[430px]">
              <img
                src={patinaImage}
                alt=""
                className="preload-image h-full w-full object-cover opacity-70"
                decoding="async"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.28),rgba(0,0,0,0.86)),radial-gradient(circle_at_45%_45%,transparent_10%,rgba(0,0,0,0.7)_76%)]" />
              <div className="absolute inset-x-5 bottom-5 rounded border border-[rgba(91,173,146,0.22)] bg-black/72 p-4 font-mono text-[0.68rem] leading-5 text-[rgba(232,201,160,0.72)] shadow-2xl backdrop-blur-sm sm:inset-x-8 sm:bottom-8 sm:text-xs">
                <p className="text-[var(--patina)]">$ sabi --resume</p>
                <p><span className="text-[var(--copper)]">tool</span> read src/lib.rs</p>
                <p><span className="text-[var(--copper)]">approval</span> edit diff before write</p>
                <p><span className="text-[var(--copper)]">session</span> append JSONL event</p>
              </div>
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-9">
              <p className="eyebrow mb-4">Inspectable agent loop</p>
              <h2 id="preload-title" className="mb-5 text-[clamp(1.9rem,4vw,3.8rem)] font-black leading-[0.98] tracking-[-0.045em] text-[var(--parchment)]">
                Every risky move has a receipt.
              </h2>
              <p className="body-copy">
                Sabi keeps the model turn legible: provider input, tool calls, approvals, diffs, and appended session events. The interface is built around the thing that matters — knowing what changed and why.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
