import { useRef } from 'react'
import { categories, type CategoryId } from '../data/products'
import { useReveal } from '../hooks/useReveal'
import { Picture } from './Picture'

// Panel widths differ so the row reads as a shop window, not a card grid.
const widths: Record<CategoryId, string> = {
  cakes: 'lg:grow-[1.45]',
  pastries: 'lg:grow-[0.95]',
  macarons: 'lg:grow-[1.2]',
  chocolates: 'lg:grow-[0.95]',
}

export function Collection({ onExplore }: { onExplore: (id: CategoryId) => void }) {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  return (
    <section id="collection" ref={root} className="bg-ivory pt-24 pb-24 lg:pt-36 lg:pb-40">
      <div className="shell">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <h2 data-lines className="text-section">
            Crafted to Delight.
          </h2>
          <p className="max-w-xs text-lg leading-relaxed">Explore our selection of handcrafted creations.</p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-x-4 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:flex lg:gap-5">
          {categories.map((c) => (
            <li key={c.id} className={`min-w-0 lg:basis-0 ${widths[c.id]}`}>
              <a href="#best-sellers" onClick={() => onExplore(c.id)} className="group block">
                <div data-unveil className="aspect-[4/5] overflow-hidden bg-beige lg:aspect-auto lg:h-[min(34rem,70svh)]">
                  <Picture
                    name={c.image}
                    alt={c.alt}
                    sizes="(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw"
                    className="transition-transform duration-1200 ease-silk group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="mt-5 text-title">{c.title}</h3>
                <p className="mt-2 max-w-[17rem] text-espresso/80">{c.description}</p>
                <span className="link mt-4 inline-block font-medium text-cocoa">
                  Explore<span className="sr-only"> {c.title}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
