import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const links = [
  { href: '#philosophy', label: 'Philosophy' },
  { href: '#features', label: 'Features' },
  { href: '#kept', label: 'Kept / omitted' },
]

export default function Navigation() {
  const triggerRef = useRef<ScrollTrigger | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    triggerRef.current = ScrollTrigger.create({
      trigger: '#hero',
      start: 'bottom 80%',
      onEnter: () => setVisible(true),
      onLeaveBack: () => setVisible(false),
    })

    return () => {
      triggerRef.current?.kill()
      triggerRef.current = null
    }
  }, [])

  const scrollTo = (target: string) => {
    const element = document.querySelector(target)
    if (!element) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    element.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <nav
      aria-label="Primary navigation"
      className="nav-shell"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(-100%)',
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      <button
        type="button"
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
        className="font-black text-lg tracking-[-0.04em] text-[var(--parchment)] transition-colors hover:text-[var(--copper)]"
      >
        SABI <span aria-hidden="true" className="text-[var(--copper)]">/ 錆</span>
      </button>

      <div className="nav-links">
        {links.map((link) => (
          <button key={link.href} type="button" onClick={() => scrollTo(link.href)} className="nav-link">
            {link.label}
          </button>
        ))}
        <a
          href="https://github.com/notquite28/sabi-agent"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-link"
        >
          GitHub
        </a>
      </div>
    </nav>
  )
}
