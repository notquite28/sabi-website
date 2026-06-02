import { useEffect, useState } from 'react'

const preloadImage = `${import.meta.env.BASE_URL}assets/copper-patina.jpg`

export default function PreloadOverlay() {
  const [visible, setVisible] = useState(true)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    let cancelled = false
    let leaveTimer = 0
    let removeTimer = 0

    const image = new Image()
    image.src = preloadImage

    const finish = () => {
      if (cancelled) return
      leaveTimer = window.setTimeout(() => {
        setLeaving(true)
        removeTimer = window.setTimeout(() => setVisible(false), 650)
      }, 1800)
    }

    if (image.decode) image.decode().then(finish, finish)
    else image.onload = finish

    return () => {
      cancelled = true
      window.clearTimeout(leaveTimer)
      window.clearTimeout(removeTimer)
    }
  }, [])

  if (!visible) return null

  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-black transition-opacity duration-500"
      style={{ opacity: leaving ? 0 : 1, pointerEvents: leaving ? 'none' : 'auto' }}
      aria-label="Loading Sabi"
      role="status"
    >
      <div className="absolute inset-0 opacity-70">
        <img src={preloadImage} alt="" className="h-full w-full scale-105 object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.15),rgba(0,0,0,0.86)_72%)]" />
      </div>

      <div className="relative w-[min(82vw,620px)] text-center">
        <p className="font-script mb-4 text-5xl text-[var(--copper)]" aria-hidden="true">錆</p>
        <p className="eyebrow mb-5 text-[var(--patina)]">Preloading copper / patina</p>
        <div className="h-px overflow-hidden bg-[rgba(240,228,208,0.16)]">
          <div className="h-full w-full origin-left animate-[preload-sweep_900ms_ease-in-out_infinite] bg-gradient-to-r from-transparent via-[var(--copper)] to-[var(--patina)]" />
        </div>
        <p className="mt-5 text-xs uppercase tracking-[0.22em] text-[rgba(232,201,160,0.58)]">Small loop. Sharp tools. Human approval.</p>
      </div>
    </div>
  )
}
