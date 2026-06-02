import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const included = [
  'OpenAI-compatible chat completions',
  'Project, user, and env config precedence',
  'Built-in file and shell tools',
  'Exa-backed web search',
  'Append-only JSONL sessions',
  'Slash commands and skills',
  'Approval prompts for risky tools',
  'Structured events for UI boundaries',
  'Thin CLI frontend',
  'Early Tauri desktop shell',
  'Project selection and autocomplete',
  'Compact tool rows and collapsible diffs',
]

const omitted = [
  'Branching session trees',
  'Session compaction',
  'OAuth or auth product surface',
  'Extension runtime',
  'Package installation',
  'Prompt-template marketplace',
  'Image support',
  'RPC mode',
  'SDK mode',
  'Full TUI interface',
  'Multi-agent orchestration',
  'Sub-agent committees',
]

export default function FeaturesKeptSection() {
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
          gsap.set('.kept-reveal', { autoAlpha: 1, y: 0, x: 0, scale: 1 })
          return undefined
        }

        const ctx = gsap.context(() => {
          gsap.fromTo(
            '.kept-reveal',
            { autoAlpha: 0, y: 30 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              ease: 'power3.out',
              stagger: 0.055,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 72%',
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
    <section ref={sectionRef} id="kept" className="relative z-10 bg-black" aria-labelledby="kept-title">
      <div className="section-shell">
        <header className="kept-reveal mx-auto mb-12 max-w-[780px] text-center">
          <p className="eyebrow mb-5">Purposefully lean</p>
          <h2 id="kept-title" className="display-title mb-6">What stayed. What stayed out.</h2>
          <p className="body-copy">
            Sabi is not trying to be a polished Claude Code clone. The article frames it as an alpha harness for understanding the category: enough structure to work, not enough machinery to hide the gears.
          </p>
        </header>


        <div className="grid gap-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
          <div className="kept-reveal terminal-card p-5 sm:p-7">
            <h3 className="eyebrow mb-5 text-[var(--patina)]">Sabi has</h3>
            <ul className="space-y-1" aria-label="Features included in Sabi">
              {included.map((item) => (
                <li key={item} className="flex items-center gap-3 border-b border-[rgba(91,173,146,0.11)] py-2 text-sm text-[var(--parchment)]">
                  <span aria-hidden="true" className="h-1.5 w-1.5 flex-none rounded-full bg-[var(--patina)] shadow-[0_0_10px_rgba(91,173,146,0.6)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div aria-hidden="true" className="hidden w-px bg-gradient-to-b from-transparent via-[var(--copper)] to-transparent opacity-40 lg:block" />

          <div className="kept-reveal terminal-card p-5 sm:p-7">
            <h3 className="eyebrow mb-5 text-[var(--copper)]">Sabi skips</h3>
            <ul className="space-y-1" aria-label="Features deliberately omitted from Sabi">
              {omitted.map((item) => (
                <li key={item} className="flex items-center gap-3 border-b border-[rgba(198,124,58,0.12)] py-2 text-sm text-[rgba(232,201,160,0.55)]">
                  <span aria-hidden="true" className="h-1.5 w-1.5 flex-none rounded-[2px] border border-[rgba(198,124,58,0.55)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="kept-reveal mx-auto mt-12 max-w-[620px] text-center text-sm italic leading-7 text-[rgba(232,201,160,0.58)]">
          “If a feature required a whiteboard, a second brain, or me pretending I was founding AgentLayer, it probably did not belong.”
        </p>
      </div>
    </section>
  )
}
