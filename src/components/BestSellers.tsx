import { useRef } from 'react'
import { categories, products, type CategoryId } from '../data/products'
import { useReveal } from '../hooks/useReveal'
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '../lib/gsap'
import { ProductCard } from './ProductCard'

export type Filter = CategoryId | 'all'

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  ...categories.map((c) => ({ id: c.id, label: c.title })),
]

interface BestSellersProps {
  filter: Filter
  onFilter: (filter: Filter) => void
}

export function BestSellers({ filter, onFilter }: BestSellersProps) {
  const root = useRef<HTMLElement>(null)
  const grid = useRef<HTMLUListElement>(null)
  const previous = useRef(filter)
  const shown = products.filter((p) => filter === 'all' || p.category === filter)
  const all = filter === 'all'

  useReveal(root)

  useGSAP(
    () => {
      if (previous.current === filter) return
      previous.current = filter
      // The section changed height, so everything below needs new trigger points.
      ScrollTrigger.refresh()
      if (!matchMedia(MOTION_OK).matches) return
      gsap.from('li', { opacity: 0, y: 24, duration: 0.7, stagger: 0.05, clearProps: 'opacity,transform' })
    },
    { scope: grid, dependencies: [filter] },
  )

  return (
    <section id="best-sellers" ref={root} className="bg-ivory pt-24 pb-24 lg:pt-40 lg:pb-44">
      <div className="shell">
        <h2 data-lines className="max-w-[16ch] text-section">
          Our Most Loved Creations.
        </h2>

        <div className="mt-8 flex flex-col gap-5 lg:mt-12 lg:flex-row lg:items-end lg:justify-between">
          <div role="group" aria-label="Filter by category" className="-mx-2 flex flex-wrap gap-x-3">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => onFilter(f.id)}
                className={`min-h-11 px-2 transition-colors duration-300 ${
                  filter === f.id ? 'font-medium text-espresso' : 'text-espresso/75 hover:text-espresso'
                }`}
              >
                <span className="link link-quiet">{f.label}</span>
              </button>
            ))}
          </div>
          <p className="text-[0.9375rem] text-espresso/80">Sample menu and prices, shown for demonstration.</p>
        </div>
        <p role="status" className="sr-only">
          {shown.length} creations shown
        </p>

        <ul
          ref={grid}
          className={`mt-10 grid grid-cols-1 gap-x-5 gap-y-14 sm:grid-cols-2 lg:mt-14 ${
            all ? 'lg:grid-cols-4 lg:pb-20' : 'lg:max-w-[62rem] lg:gap-x-10'
          }`}
        >
          {shown.map((product) => (
            <li key={product.id} className={`min-w-0 ${all ? 'lg:even:translate-y-20' : ''}`}>
              <ProductCard
                product={product}
                sizes={
                  all
                    ? '(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw'
                    : '(min-width: 1024px) 30rem, (min-width: 640px) 48vw, 100vw'
                }
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
