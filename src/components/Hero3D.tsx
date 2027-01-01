import { Component, Suspense, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import { createRoot, extend, useFrame, useThree, type ReconcilerRoot } from '@react-three/fiber'
import { PerformanceMonitor, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { heroDesserts, heroImage, heroShadow, type HeroDessert, type Placement } from '../data/hero'
import { DEPTH_GRID, heroDepth } from '../data/heroDepth'
import { gsap } from '../lib/gsap'

// Only what the scene uses. <Canvas> would register, and ship, all of three.js.
extend({
  AmbientLight: THREE.AmbientLight,
  DirectionalLight: THREE.DirectionalLight,
  Mesh: THREE.Mesh,
  MeshBasicMaterial: THREE.MeshBasicMaterial,
  MeshStandardMaterial: THREE.MeshStandardMaterial,
  PlaneGeometry: THREE.PlaneGeometry,
})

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
/** How far each dessert turns from side to side by itself, in radians. Phones have no pointer, so they get more. */
const SWAY = 0.24
/** Visible height of the scene at the back wall, z = 0 */
const VIEW_HEIGHT = 2 * CAMERA_Z * Math.tan(THREE.MathUtils.degToRad(FOV / 2))

/** Height of the relief as a fraction of a dessert's width */
const RELIEF = 0.32

/** The picture bent over its height map, so turning it shows its sides and real overlap. */
function useReliefGeometry(id: string, light: boolean) {
  const geometry = useMemo(() => {
    const bytes = atob(heroDepth[id])
    const step = light ? 2 : 1
    const n = Math.floor((DEPTH_GRID - 1) / step)
    const plane = new THREE.PlaneGeometry(1, 1, n, n)
    const { position } = plane.attributes
    for (let i = 0; i < position.count; i++) {
      const u = Math.round((position.getX(i) + 0.5) * (DEPTH_GRID - 1))
      const v = Math.round((0.5 - position.getY(i)) * (DEPTH_GRID - 1))
      position.setZ(i, (bytes.charCodeAt(v * DEPTH_GRID + u) / 255 - 0.5) * RELIEF)
    }
    plane.computeVertexNormals()
    return plane
  }, [id, light])
  useEffect(() => () => geometry.dispose(), [geometry])
  return geometry
}

interface DessertProps {
  item: HeroDessert
  light: boolean
  place: Placement
  index: number
  pointer: RefObject<{ x: number; y: number }>
  scroll: RefObject<number>
}

function Dessert({ item, light, place, index, pointer, scroll }: DessertProps) {
  const geometry = useReliefGeometry(item.id, light)
  const [map, shadowMap] = useTexture([heroImage(item, !light), heroShadow(item)], (loaded) =>
    loaded.forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace
      t.anisotropy = 4
    }),
  )
  const body = useRef<THREE.Mesh>(null)
  const shadow = useRef<THREE.Mesh>(null)
  const shadowMaterial = useRef<THREE.MeshBasicMaterial>(null)
  // 0 matches the still picture this takes over from, 1 is full movement.
  const motion = useRef({ t: 0 })
  const size = useThree((s) => s.size)

  useEffect(() => {
    const tween = gsap.to(motion.current, { t: 1, duration: 2.5, delay: 0.6, ease: 'sine.inOut' })
    return () => {
      tween.kill()
    }
  }, [])

  // Nearer objects are drawn smaller and closer in so the layout holds in perspective.
  const nearness = (CAMERA_Z - item.depth) / CAMERA_Z
  const unit = VIEW_HEIGHT / size.height
  const diameter = place.size * Math.min(size.width, size.height) * unit * nearness
  const homeX = place.x * size.width * unit * nearness
  const homeY = place.y * size.height * unit * nearness

  useFrame(({ clock }) => {
    if (!body.current || !shadow.current || !shadowMaterial.current) return
    const time = clock.elapsedTime
    const phase = index * 1.7
    const m = motion.current.t
    const s = scroll.current
    const p = pointer.current

    const float = Math.sin(time * 0.55 + phase) * 0.09 * m
    const x = homeX + p.x * 0.2 * item.depth
    const y = homeY + float + p.y * 0.13 * item.depth + s * (0.5 + item.depth * 1.1)

    body.current.position.set(x, y, item.depth)
    body.current.rotation.set(
      -p.y * 0.2 + Math.cos(time * 0.5 + phase) * 0.1 * m + s * 0.5,
      p.x * 0.27 + Math.sin(time * 0.6 + phase) * (light ? 0.36 : SWAY) * m,
      item.tilt + Math.sin(time * 0.4 + phase) * 0.02 * m + s * item.tilt * 1.5,
    )

    // The key light sits upper left, so shadows fall down and to the right.
    const reach = 0.14 + item.depth * 0.1
    shadow.current.position.set((x / nearness) + reach, (y / nearness) - reach * 1.5, 0)
    shadow.current.rotation.z = body.current.rotation.z
    shadowMaterial.current.opacity = 0.62 - item.depth * 0.1 - float * 0.8
  })

  return (
    <>
      <mesh ref={shadow} scale={(diameter / nearness) * 1.3} renderOrder={index}>
        <planeGeometry />
        <meshBasicMaterial ref={shadowMaterial} map={shadowMap} transparent opacity={0} depthWrite={false} toneMapped={false} />
      </mesh>
      {/* Depth is cleared first: a dessert hides its own far side, never its neighbours. */}
      <mesh ref={body} onBeforeRender={(renderer) => renderer.clearDepth()} geometry={geometry} scale={diameter} renderOrder={10 + index}>
        <meshStandardMaterial
          map={map}
          transparent
          alphaTest={0.02}
          roughness={0.5}
          toneMapped={false}
        />
      </mesh>
    </>
  )
}

function Scene({ light, scroll, onReady }: Omit<Hero3DProps, 'onSlow'>) {
  const pointer = useRef({ x: 0, y: 0 })

  // Ready once the textures have really been drawn.
  const frames = useRef(0)
  useFrame(() => {
    if (++frames.current === 3) onReady()
  })

  useEffect(() => {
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
  }, [])

  return (
    <>
      <ambientLight intensity={2.1} color="#fff4e4" />
      <directionalLight position={[-4, 5, 7]} intensity={1.7} color="#ffe9cc" />
      {heroDesserts.map((item, i) => {
        const place = light ? item.narrow : item.wide
        return (
          place && (
            <Dessert key={item.id} item={item} light={light} place={place} index={i} pointer={pointer} scroll={scroll} />
          )
        )
      })}
    </>
  )
}

/** A failed texture or shader leaves the still pictures in place. */
class SceneBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onError()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

export default function Hero3D({ light, scroll, onReady, onSlow }: Hero3DProps) {
  const host = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const declines = useRef(0)
  const [dpr, setDpr] = useState(light ? 1.5 : 1.75)
  const [root, setRoot] = useState<ReconcilerRoot<HTMLCanvasElement> | null>(null)
  const [size, setSize] = useState<{ width: number; height: number } | null>(null)

  useEffect(() => {
    const box = host.current!
    const canvas = document.createElement('canvas')
    canvas.style.display = 'block'
    box.append(canvas)
    const created = createRoot(canvas)
    setRoot(created)
    const observer = new ResizeObserver(() => setSize({ width: box.clientWidth, height: box.clientHeight }))
    observer.observe(box)
    return () => {
      observer.disconnect()
      created.unmount()
      canvas.remove()
    }
  }, [])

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

  useEffect(() => {
    if (!root || !size) return
    let live = true
    root
      .configure({
        size: { ...size, top: 0, left: 0 },
        dpr: [1, dpr],
        frameloop: visible ? 'always' : 'never',
        camera: { position: [0, 0, CAMERA_Z], fov: FOV },
        gl: { alpha: true, antialias: !light, powerPreference: 'high-performance' },
      })
      .then((configured) => {
        if (!live) return
        configured.render(
          <SceneBoundary onError={onSlow}>
            <PerformanceMonitor
              // Sharpness goes first. Only a device that still cannot keep 20 fps loses the 3D.
              bounds={() => [20, Infinity]}
              onDecline={() => (++declines.current > 2 ? onSlow() : setDpr(1))}
            >
              <Suspense fallback={null}>
                <Scene light={light} scroll={scroll} onReady={onReady} />
              </Suspense>
            </PerformanceMonitor>
          </SceneBoundary>,
        )
      })
      .catch(() => live && onSlow())
    return () => {
      live = false
    }
  }, [root, size, dpr, visible, light, scroll, onReady, onSlow])

  return <div ref={host} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden" />
}
