import { useEffect, useState } from 'react'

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

function detect(): HeroMode {
  const nav = navigator as DeviceNavigator
  const weak =
    (nav.deviceMemory ?? 8) < 4 || (nav.hardwareConcurrency ?? 8) < 4 || nav.connection?.saveData === true
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (calm || weak || !hasWebGL()) return 'static'
  return matchMedia('(min-width: 1024px)').matches ? 'full' : 'light'
}

/** Decides how much hero a device gets. `downgrade` drops to still images. */
export function useHeroMode() {
  const [mode, setMode] = useState<HeroMode>(detect)

  useEffect(() => {
    const queries = [matchMedia('(min-width: 1024px)'), matchMedia('(prefers-reduced-motion: reduce)')]
    const update = () => setMode(detect())
    queries.forEach((q) => q.addEventListener('change', update))
    return () => queries.forEach((q) => q.removeEventListener('change', update))
  }, [])

  return { mode, downgrade: () => setMode('static') }
}
