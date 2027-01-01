import { useCallback, useEffect, useState } from 'react'

export type HeroMode = 'static' | 'light' | 'full'

type DeviceNavigator = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }

function hasWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return Boolean(gl)
  } catch {
    return false
  }
}

const isWide = () => matchMedia('(min-width: 1024px)').matches

function detect(): HeroMode {
  const nav = navigator as DeviceNavigator
  const weak =
    (nav.deviceMemory ?? 8) < 4 || (nav.hardwareConcurrency ?? 8) < 4 || nav.connection?.saveData === true
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (calm || weak || !hasWebGL()) return 'static'
  return isWide() ? 'full' : 'light'
}

/** Decides how much hero a device gets. `downgrade` drops to still images. */
export function useHeroMode() {
  const [mode, setMode] = useState<HeroMode>(detect)
  const [wide, setWide] = useState(isWide)

  useEffect(() => {
    const queries = [matchMedia('(min-width: 1024px)'), matchMedia('(prefers-reduced-motion: reduce)')]
    const update = () => {
      setMode(detect())
      setWide(isWide())
    }
    queries.forEach((q) => q.addEventListener('change', update))
    return () => queries.forEach((q) => q.removeEventListener('change', update))
  }, [])

  const downgrade = useCallback(() => setMode('static'), [])

  return { mode, wide, downgrade }
}
