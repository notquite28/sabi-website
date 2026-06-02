import { useEffect, useRef, useCallback } from 'react'
import * as THREE from 'three'

export default function ObsidianDust() {
  const containerRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef(0)
  const mouseRef = useRef({ x: 0, y: 0 })

  const setScrollProgress = useCallback((progress: number) => {
    scrollRef.current = Math.max(0, Math.min(1, progress))
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const windowHalfX = window.innerWidth / 2
    const windowHalfY = window.innerHeight / 2

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    container.appendChild(renderer.domElement)

    // Procedural dust textures
    const textures: THREE.CanvasTexture[] = []
    for (let i = 1; i <= 5; i++) {
      const canvas = document.createElement('canvas')
      canvas.width = 16
      canvas.height = 16
      const ctx = canvas.getContext('2d')!
      ctx.clearRect(0, 0, 16, 16)
      ctx.fillStyle = '#ffffff'
      ctx.beginPath()
      ctx.arc(8, 8, i, 0, Math.PI * 2)
      ctx.fill()
      const tex = new THREE.CanvasTexture(canvas)
      tex.needsUpdate = true
      textures.push(tex)
    }

    // Particle Cloud Materials (25 variations)
    const baseColors = ['#E8C9A0', '#C67C3A', '#5BAD92']
    const clouds = new THREE.Group()
    const geometry: THREE.BufferGeometry[] = []

    for (let i = 0; i < 25; i++) {
      const geo = new THREE.BufferGeometry()
      const vertices = new Float32Array(1500 * 3)

      for (let j = 0; j < 1500; j++) {
        vertices[j * 3] = (Math.random() * 2 - 1) * 50
        vertices[j * 3 + 1] = (Math.random() * 2 - 1) * 50
        vertices[j * 3 + 2] = (Math.random() * 2 - 1) * 50
      }

      geo.setAttribute('position', new THREE.BufferAttribute(vertices, 3))
      geometry.push(geo)

      const texture = textures[i % 5]
      const color = new THREE.Color(baseColors[i % 3])

      const material = new THREE.PointsMaterial({
        size: 1,
        map: texture,
        depthTest: false,
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity: 0.6,
        color: color,
      })

      const p = new THREE.Points(geo, material)
      p.rotation.x = Math.random() * 6
      p.rotation.y = Math.random() * 6
      p.rotation.z = Math.random() * 6
      clouds.add(p)
    }

    scene.add(clouds)

    let targetX = 0
    let targetY = 0
    let animationId: number

    const animate = () => {
      const targetXVal = (mouseRef.current.x - windowHalfX) * 0.5
      const targetYVal = (mouseRef.current.y - windowHalfY) * 0.5
      targetX += 0.02 * (targetXVal - targetX)
      targetY += 0.02 * (targetYVal - targetY)

      clouds.rotation.y = 0.05 * targetX * 0.001
      clouds.rotation.x = 0.05 * targetY * 0.001

      camera.position.z = 5 - scrollRef.current * 7

      for (let c = 0; c < clouds.children.length; c++) {
        const child = clouds.children[c]
        child.rotation.y += 0.01
        child.rotation.x += 0.02
        child.rotation.z += 0.005
      }

      renderer.render(scene, camera)
      animationId = requestAnimationFrame(animate)
    }

    animate()

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX
      mouseRef.current.y = e.clientY
    }

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('resize', onResize)

    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      if (maxScroll > 0) {
        setScrollProgress(window.scrollY / maxScroll)
      }
    }
    window.addEventListener('scroll', onScroll)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', onScroll)
      renderer.dispose()
      geometry.forEach(g => g.dispose())
      textures.forEach(t => t.dispose())
      container.removeChild(renderer.domElement)
    }
  }, [setScrollProgress])

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
      }}
    />
  )
}
