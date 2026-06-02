import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const assetBase = import.meta.env.BASE_URL
const patinaImage = `${assetBase}assets/copper-patina.jpg`
const copperFlowVideo = `${assetBase}assets/copper-flow.mp4`

function drawCover(ctx: CanvasRenderingContext2D, video: HTMLVideoElement, width: number, height: number) {
  const videoWidth = video.videoWidth
  const videoHeight = video.videoHeight
  if (videoWidth === 0 || videoHeight === 0) return

  const scale = Math.max(width / videoWidth, height / videoHeight)
  const drawWidth = videoWidth * scale
  const drawHeight = videoHeight * scale
  ctx.drawImage(video, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight)
}

function prefersStaticBackdrop() {
  if (typeof window === 'undefined') return true
  return (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    window.matchMedia('(prefers-reduced-data: reduce)').matches ||
    window.matchMedia('(max-width: 760px)').matches
  )
}

export default function HeroVideoScrub() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fadeRef = useRef<HTMLDivElement>(null)
  const [fallback, setFallback] = useState(prefersStaticBackdrop)

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    const fade = fadeRef.current
    if (!container || !canvas || !fade) return

    const staticBackdrop = prefersStaticBackdrop()
    if (staticBackdrop) {
      return undefined
    }

    const ctx = canvas.getContext('2d')
    if (!ctx) {
      queueMicrotask(() => setFallback(true))
      return undefined
    }

    const video = document.createElement('video')
    video.muted = true
    video.playsInline = true
    video.preload = 'auto'
    video.crossOrigin = 'anonymous'
    video.src = copperFlowVideo

    let ready = false
    let duration = 0
    let pendingTime = 0
    let renderedTime = -1
    let seekInFlight = false

    const drawFrame = () => {
      drawCover(ctx, video, window.innerWidth, window.innerHeight)
      renderedTime = video.currentTime
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(window.innerWidth * dpr)
      canvas.height = Math.floor(window.innerHeight * dpr)
      canvas.style.width = '100%'
      canvas.style.height = '100%'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (ready) drawFrame()
    }

    const seekToPendingTime = () => {
      if (!ready || duration <= 0 || seekInFlight) return
      const targetTime = Math.min(duration - 0.05, Math.max(0, pendingTime))
      if (Math.abs(renderedTime - targetTime) < 0.025) return

      seekInFlight = true
      video.currentTime = targetTime
    }

    const setProgress = (progress: number) => {
      pendingTime = progress * duration
      fade.style.opacity = String(gsap.utils.clamp(0, 1, (progress - 0.46) / 0.12))

      seekToPendingTime()
    }

    const onReady = () => {
      duration = Number.isFinite(video.duration) ? video.duration : 0
      ready = duration > 0
      if (!ready) {
        setFallback(true)
        return
      }
      resize()
      drawFrame()
      setFallback(false)
    }

    const onSeeked = () => {
      seekInFlight = false
      drawFrame()
      seekToPendingTime()
    }

    const onError = () => setFallback(true)

    resize()
    window.addEventListener('resize', resize)
    video.addEventListener('loadeddata', onReady)
    video.addEventListener('seeked', onSeeked)
    video.addEventListener('error', onError)

    const hero = document.querySelector('#hero')
    const trigger = ScrollTrigger.create({
      trigger: hero ?? container,
      start: 'top top',
      end: () => `+=${hero?.clientHeight ?? window.innerHeight}`,
      scrub: 0.2,
      onUpdate: (self) => setProgress(self.progress),
    })

    return () => {
      trigger.kill()
      window.removeEventListener('resize', resize)
      video.removeEventListener('loadeddata', onReady)
      video.removeEventListener('seeked', onSeeked)
      video.removeEventListener('error', onError)
      video.pause()
      video.removeAttribute('src')
      video.load()
    }
  }, [])

  return (
    <div ref={containerRef} className="fixed inset-0 z-0 bg-black" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          opacity: fallback ? 1 : 0.34,
          background: fallback
            ? `linear-gradient(180deg, rgba(0,0,0,0.24), rgba(0,0,0,0.78)), radial-gradient(circle at 52% 38%, rgba(91,173,146,0.2), transparent 15rem), url("${patinaImage}") center / cover`
            : 'radial-gradient(circle at 18% 20%, rgba(198,124,58,0.28), transparent 28rem), radial-gradient(circle at 82% 36%, rgba(91,173,146,0.18), transparent 34rem), linear-gradient(135deg, #020201, #100a05 48%, #000 100%)',
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" style={{ opacity: fallback ? 0 : 0.72 }} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_28%,rgba(0,0,0,0.72)_100%)]" />
      <div className="absolute inset-0 opacity-[0.12] mix-blend-screen" style={{ backgroundImage: 'linear-gradient(rgba(240,228,208,0.08) 1px, transparent 1px)', backgroundSize: '100% 1.35rem' }} />
      <div ref={fadeRef} className="absolute inset-0 bg-black opacity-0" />
    </div>
  )
}
