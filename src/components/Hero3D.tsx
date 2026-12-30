import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { PerformanceMonitor, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { heroDesserts, type HeroDessert, type Placement } from '../data/hero'
import { gsap } from '../lib/gsap'

interface Hero3DProps {
  /** Fewer objects, simpler geometry and a lower pixel ratio */
  light: boolean
  /** 0 at the top of the page, 1 once the hero has scrolled away */
  scroll: RefObject<number>
  onReady: () => void
  onSlow: () => void
}

const CAMERA_Z = 10
const FOV = 30
/** Visible height of the scene at the back wall, z = 0 */
const VIEW_HEIGHT = 2 * CAMERA_Z * Math.tan(THREE.MathUtils.degToRad(FOV / 2))

/** A shallow dome: the render gains real relief, so tilting it shows parallax. */
function useReliefGeometry(segments: number) {
  const geometry = useMemo(() => {
    const plane = new THREE.PlaneGeometry(1, 1, segments, segments)
    const position = plane.attributes.position
    for (let i = 0; i < position.count; i++) {
      const r = Math.min(1, Math.hypot(position.getX(i), position.getY(i)) * 2)
      position.setZ(i, 0.2 * Math.sqrt(1 - r * r))
    }
    plane.computeVertexNormals()
    return plane
  }, [segments])
  useEffect(() => () => geometry.dispose(), [geometry])
  return geometry
}

interface DessertProps {
  item: HeroDessert
  place: Placement
  index: number
  geometry: THREE.BufferGeometry
  pointer: RefObject<{ x: number; y: number }>
  scroll: RefObject<number>
}

function Dessert({ item, place, index, geometry, pointer, scroll }: DessertProps) {
  const [map, shadowMap] = useTexture([`${import.meta.env.BASE_URL}images/${item.id}.webp`, `${import.meta.env.BASE_URL}images/${item.id}-shadow.webp`], (loaded) =>
    loaded.forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace
      t.anisotropy = 4
    }),
  )
  const body = useRef<THREE.Mesh>(null)
  const shadow = useRef<THREE.Mesh>(null)
  const shadowMaterial = useRef<THREE.MeshBasicMaterial>(null)
  const bodyMaterial = useRef<THREE.MeshStandardMaterial>(null)
  const entrance = useRef({ t: 0 })
  const size = useThree((s) => s.size)

  useEffect(() => {
    const tween = gsap.to(entrance.current, { t: 1, duration: 1.8, delay: 0.1 + index * 0.12, ease: 'expo.out' })
    return () => {
      tween.kill()
    }
  }, [index])

  // Nearer objects are drawn smaller and closer in so the layout holds in perspective.
  const nearness = (CAMERA_Z - item.depth) / CAMERA_Z
  const unit = VIEW_HEIGHT / size.height
  const diameter = place.size * Math.min(size.width, size.height) * unit * nearness
  const homeX = place.x * size.width * unit * nearness
  const homeY = place.y * size.height * unit * nearness

  useFrame(({ clock }) => {
    if (!body.current || !shadow.current || !shadowMaterial.current || !bodyMaterial.current) return
    const time = clock.elapsedTime
    const phase = index * 1.7
    const arrive = entrance.current.t
    const s = scroll.current
    const p = pointer.current

    const float = Math.sin(time * 0.55 + phase) * 0.055
    const x = homeX + p.x * 0.09 * item.depth
    const y = homeY + float + p.y * 0.06 * item.depth + s * (0.5 + item.depth * 0.75) - (1 - arrive) * 0.9

    body.current.position.set(x, y, item.depth)
    body.current.rotation.set(
      -p.y * 0.16 + s * 0.25,
      p.x * 0.24 + Math.sin(time * 0.35 + phase) * 0.05,
      item.tilt + Math.sin(time * 0.4 + phase) * 0.02 + s * item.tilt * 1.5,
    )
    bodyMaterial.current.opacity = Math.min(1, arrive * 1.4)

    // The key light sits upper left, so shadows fall down and to the right.
    const reach = 0.14 + item.depth * 0.1
    shadow.current.position.set((x / nearness) + reach, (y / nearness) - reach * 1.5, 0)
    shadow.current.rotation.z = body.current.rotation.z
    shadowMaterial.current.opacity = arrive * (0.62 - item.depth * 0.1 - float * 0.8)
  })

  return (
    <>
      <mesh ref={shadow} scale={(diameter / nearness) * 1.3} renderOrder={index}>
        <planeGeometry />
        <meshBasicMaterial ref={shadowMaterial} map={shadowMap} transparent opacity={0} depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh ref={body} geometry={geometry} scale={diameter} renderOrder={10 + index}>
        <meshStandardMaterial
          ref={bodyMaterial}
          map={map}
          transparent
          opacity={0}
          depthWrite={false}
          roughness={0.75}
          toneMapped={false}
        />
      </mesh>
    </>
  )
}

function Scene({ light, scroll, onReady }: Omit<Hero3DProps, 'onSlow'>) {
  const geometry = useReliefGeometry(light ? 16 : 32)
  const pointer = useRef({ x: 0, y: 0 })

  useEffect(() => {
    onReady()
    if (!matchMedia('(pointer: fine)').matches) return
    const toX = gsap.quickTo(pointer.current, 'x', { duration: 1.4, ease: 'power3' })
    const toY = gsap.quickTo(pointer.current, 'y', { duration: 1.4, ease: 'power3' })
    const onMove = (e: PointerEvent) => {
      toX((e.clientX / window.innerWidth) * 2 - 1)
      toY(1 - (e.clientY / window.innerHeight) * 2)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      toX.tween.kill()
      toY.tween.kill()
    }
  }, [onReady])

  return (
    <>
      <ambientLight intensity={2.1} color="#fff4e4" />
      <directionalLight position={[-4, 5, 7]} intensity={1.7} color="#ffe9cc" />
      {heroDesserts.map((item, i) => {
        const place = light ? item.narrow : item.wide
        return (
          place && (
            <Dessert key={item.id} item={item} place={place} index={i} geometry={geometry} pointer={pointer} scroll={scroll} />
          )
        )
      })}
    </>
  )
}

export default function Hero3D({ light, scroll, onReady, onSlow }: Hero3DProps) {
  const [visible, setVisible] = useState(true)
  const [dpr, setDpr] = useState(light ? 1.5 : 1.75)

  // The hero stays pinned beneath the page, so stop drawing once it is covered.
  useEffect(() => {
    const update = () => setVisible(!document.hidden && window.scrollY < window.innerHeight)
    update()
    window.addEventListener('scroll', update, { passive: true })
    document.addEventListener('visibilitychange', update)
    return () => {
      window.removeEventListener('scroll', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  return (
    <div aria-hidden className="absolute inset-0">
      <Canvas
        dpr={[1, dpr]}
        frameloop={visible ? 'always' : 'never'}
        camera={{ position: [0, 0, CAMERA_Z], fov: FOV }}
        gl={{ alpha: true, antialias: !light, powerPreference: 'high-performance' }}
        style={{ pointerEvents: 'none' }}
      >
        <PerformanceMonitor onDecline={() => setDpr(1)} flipflops={2} onFallback={onSlow}>
          <Scene light={light} scroll={scroll} onReady={onReady} />
        </PerformanceMonitor>
      </Canvas>
    </div>
  )
}
