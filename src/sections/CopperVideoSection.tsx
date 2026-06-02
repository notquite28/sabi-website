import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function CopperVideoSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (video) {
      video.playbackRate = 0.5 // Slow, meditative pace
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        end: 'center center',
        scrub: false,
        toggleActions: 'play none none reverse',
      },
    })

    tl.fromTo(
      overlayRef.current,
      { opacity: 1 },
      { opacity: 0.3, duration: 1.5, ease: 'power2.out' }
    ).fromTo(
      textRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
      '-=0.8'
    )

    return () => { tl.kill() }
  }, [])

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 10,
        height: '80vh',
        minHeight: '500px',
        overflow: 'hidden',
        background: '#000000',
      }}
    >
      {/* Video background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.6,
        }}
      >
        <source src="./assets/copper-flow.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay that fades on scroll */}
      <div
        ref={overlayRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.4) 60%, #000000 100%)',
          zIndex: 1,
        }}
      />

      {/* Centered text */}
      <div
        ref={textRef}
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 2,
          textAlign: 'center',
          maxWidth: '600px',
          padding: '0 2rem',
          opacity: 0,
        }}
      >
        <div
          className="font-script"
          style={{
            fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
            color: '#5BAD92',
            marginBottom: '1rem',
            textShadow: '0 0 60px rgba(91, 173, 146, 0.3)',
          }}
        >
          Wabisabi
        </div>
        <p
          style={{
            fontSize: 'clamp(0.875rem, 1.1vw, 1.05rem)',
            lineHeight: 1.8,
            color: '#F0E4D0',
            opacity: 0.85,
          }}
        >
          The patina that forms on copper — beautiful because it is imperfect.
          Sabi is the same: small, boring, honest. Not the polished demo that
          spawns a million subagents and erases your S3 bucket.
        </p>
        <div
          style={{
            marginTop: '2rem',
            width: '40px',
            height: '1px',
            background: 'linear-gradient(to right, transparent, #C67C3A, transparent)',
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        />
      </div>
    </section>
  )
}
