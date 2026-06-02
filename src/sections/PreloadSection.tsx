import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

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
                src="/assets/copper-patina.jpg"
                alt="Copper patina texture used as the Sabi visual preload"
                className="preload-image h-full w-full object-cover"
                decoding="async"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent_18%,rgba(0,0,0,0.62)_78%)]" />
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-9">
              <p className="eyebrow mb-4">Preloaded texture</p>
              <h2 id="preload-title" className="mb-5 text-[clamp(1.9rem,4vw,3.8rem)] font-black leading-[0.98] tracking-[-0.045em] text-[var(--parchment)]">
                Copper, patina, rust, restraint.
              </h2>
              <p className="body-copy">
                This is the visual material for the site: not a second video, not another heavy scene, just the copper-patina texture loaded early and used as a quiet bridge into the mechanics.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
