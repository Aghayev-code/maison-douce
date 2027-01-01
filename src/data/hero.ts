/**
 * The floating composition. Positions are fractions of the hero, measured from
 * its centre (x: -0.5 left to 0.5 right, y: -0.5 bottom to 0.5 top), so the
 * WebGL scene and the still fallback share one layout.
 */
export interface Placement {
  x: number
  y: number
  /** Diameter as a fraction of the shorter side of the hero */
  size: number
}

export interface HeroDessert {
  id: string
  wide: Placement
  /** Left out on small screens when undefined */
  narrow?: Placement
  /** Distance from the back wall; nearer objects move more */
  depth: number
  tilt: number
}

export const heroDesserts: HeroDessert[] = [
  { id: 'hero-croissant', wide: { x: 0.4, y: 0.285, size: 0.34 }, narrow: { x: 0.27, y: 0.335, size: 0.42 }, depth: 0.5, tilt: 0.1 },
  { id: 'hero-strawberry-tart', wide: { x: 0.11, y: 0.275, size: 0.3 }, depth: 0.7, tilt: -0.08 },
  { id: 'hero-mousse-cake', wide: { x: 0.25, y: -0.055, size: 0.54 }, narrow: { x: -0.13, y: 0.2, size: 0.62 }, depth: 1.1, tilt: 0.03 },
  { id: 'hero-pistachio', wide: { x: 0.415, y: -0.3, size: 0.36 }, depth: 1.5, tilt: -0.12 },
  { id: 'hero-macarons', wide: { x: 0.095, y: -0.335, size: 0.27 }, narrow: { x: 0.33, y: 0.09, size: 0.34 }, depth: 1.8, tilt: 0.1 },
]

const file = (name: string) => `${import.meta.env.BASE_URL}images/${name}.webp`

/** The still and the WebGL texture use the same file, so it downloads once. */
export const heroImage = (item: HeroDessert, wide: boolean) =>
  file(`${item.id}-${wide ? (item.wide.size > 0.5 ? 900 : 640) : 480}`)
export const heroShadow = (item: HeroDessert) => file(`${item.id}-shadow`)
