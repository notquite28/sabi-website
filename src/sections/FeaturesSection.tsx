import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    label: 'Agent loop',
    title: 'Linear on purpose',
    description: 'Add the user message, send provider input, receive text and tool calls, execute tools, append results, repeat. A hard 30-round cap keeps runaway loops finite.',
  },
  {
    label: 'Tool registry',
    title: 'Small tools, sharp edges',
    description: 'read, write, edit, bash, ls, grep, find, web_search, and exa_search. grep is rg, find is fd, and diffs use similar: battle-tested tools behind clear boundaries.',
  },
  {
    label: 'Approvals',
    title: 'Risky work stops at the user',
    description: 'Read-only tools run freely. write, edit, and bash require approval in interactive mode. /fiwb exists for a single process, then resets after restart.',
  },
  {
    label: 'Sessions',
    title: 'Append-only memory',
    description: 'JSONL sessions live under ~/.sabi/sessions/. --resume loads the latest non-empty session for the current directory, while system prompts are re-injected rather than stored.',
  },
  {
    label: 'Frontend boundary',
    title: 'CLI first, shell second',
    description: 'Core logic lives behind src/lib.rs. The CLI stays thin, and the early Tauri desktop shell calls the same Rust engine directly instead of parsing terminal output.',
  },
  {
    label: 'Provider layer',
    title: 'Boring compatibility',
    description: 'The provider path builds an OpenAI-style chat completions request, maps the response back into Sabi messages, and keeps --check-provider around for base URL mistakes.',
  },
]

export default function FeaturesSection() {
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
          gsap.set('.feature-reveal', { autoAlpha: 1, y: 0 })
          return undefined
        }

        const ctx = gsap.context(() => {
          gsap.fromTo(
            '.feature-reveal',
            { autoAlpha: 0, y: 34 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.72,
              ease: 'power3.out',
              stagger: 0.075,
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
    <section ref={sectionRef} id="features" className="relative z-10 bg-black" aria-labelledby="features-title">
      <div className="section-shell">
        <div className="feature-reveal mb-10 max-w-[760px]">
          <p className="eyebrow mb-4">The meat and bones</p>
          <h2 id="features-title" className="display-title mb-6">The loop is the product.</h2>
          <p className="body-copy">
            The removed WebGL visual was only atmosphere. The important part is the harness text: the specific machinery Sabi keeps visible so a model turn can be inspected instead of guessed at.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => (
            <article key={feature.label} className="feature-reveal terminal-card p-5 sm:p-6">
              <p className="eyebrow mb-3 text-[var(--copper)]">{String(index + 1).padStart(2, '0')} / {feature.label}</p>
              <h3 className="mb-4 text-[clamp(1.45rem,2.4vw,2.25rem)] font-black leading-[1.04] tracking-[-0.035em] text-[var(--parchment)]">{feature.title}</h3>
              <p className="body-copy text-[0.92rem]">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
