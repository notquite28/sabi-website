import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { glassVertexShader } from '@/shaders/glassVertex.glsl'
import { glassFragmentShader } from '@/shaders/glassFragment.glsl'
import { waveFragmentShader } from '@/shaders/waveFragment.glsl'

interface GlassSphereProps {
  scrollProgress: React.MutableRefObject<number>
  reduceMotion: boolean
}

function GlassSphere({ scrollProgress, reduceMotion }: GlassSphereProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const { camera } = useThree()

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSpeed: { value: reduceMotion ? 0 : 0.35 },
      uAmplitude: { value: reduceMotion ? 0.015 : 0.04 },
      uMorphProgress: { value: reduceMotion ? 1 : 0 },
      uRefraction: { value: 0.5 },
      uColor1: { value: new THREE.Color('#000000') },
      uColor2: { value: new THREE.Color('#5BAD92') },
      uOpacity: { value: reduceMotion ? 0.32 : 0 },
      uCameraPosition: { value: new THREE.Vector3() },
    }),
    [reduceMotion]
  )

  useFrame((state) => {
    if (!meshRef.current) return
    const material = meshRef.current.material as THREE.ShaderMaterial
    const progress = reduceMotion ? 1 : scrollProgress.current
    const morphProgress = Math.min(1, progress * 1.45)
    const opacity = Math.min(0.58, progress * 1.05)

    material.uniforms.uTime.value = reduceMotion ? 0 : state.clock.elapsedTime
    material.uniforms.uMorphProgress.value = THREE.MathUtils.lerp(material.uniforms.uMorphProgress.value, morphProgress, reduceMotion ? 1 : 0.055)
    material.uniforms.uOpacity.value = THREE.MathUtils.lerp(material.uniforms.uOpacity.value, opacity, reduceMotion ? 1 : 0.055)

    if (!reduceMotion) {
      meshRef.current.rotation.y += 0.0012
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.16) * 0.08
    }
    material.uniforms.uCameraPosition.value.copy(camera.position)
  })

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <icosahedronGeometry args={[1.45, reduceMotion ? 16 : 36]} />
      <shaderMaterial vertexShader={glassVertexShader} fragmentShader={glassFragmentShader} uniforms={uniforms} transparent depthWrite={false} side={THREE.DoubleSide} />
    </mesh>
  )
}

function WaveBackdrop({ reduceMotion }: { reduceMotion: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), [])

  useFrame((state) => {
    if (!meshRef.current || reduceMotion) return
    const material = meshRef.current.material as THREE.ShaderMaterial
    material.uniforms.uTime.value = state.clock.elapsedTime * 0.65
  })

  return (
    <mesh ref={meshRef} position={[0, 0, -3]}>
      <planeGeometry args={[15, 10, reduceMotion ? 1 : 8, reduceMotion ? 1 : 8]} />
      <shaderMaterial
        vertexShader={/* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={waveFragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  )
}

interface GlassMorphSceneProps {
  scrollProgress: React.MutableRefObject<number>
}

export default function GlassMorphScene({ scrollProgress }: GlassMorphSceneProps) {
  const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const lowPower = typeof window !== 'undefined' && window.matchMedia('(max-width: 899px)').matches

  return (
    <Canvas
      frameloop={reduceMotion ? 'demand' : 'always'}
      dpr={lowPower || reduceMotion ? 1 : [1, 1.5]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
      gl={{ alpha: true, antialias: !lowPower && !reduceMotion, powerPreference: 'low-power' }}
    >
      <ambientLight intensity={0.28} />
      <pointLight position={[5, 5, 5]} color="#5BAD92" intensity={0.65} />
      <pointLight position={[-5, -3, 3]} color="#C67C3A" intensity={0.42} />
      <WaveBackdrop reduceMotion={reduceMotion} />
      <GlassSphere scrollProgress={scrollProgress} reduceMotion={reduceMotion} />
    </Canvas>
  )
}
