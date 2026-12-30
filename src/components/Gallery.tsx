import { useRef } from 'react'
import { gallery } from '../data/gallery'
import { useReveal } from '../hooks/useReveal'
import { Picture } from './Picture'

export function Gallery() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  return (
    <section id="gallery" ref={root} className="overflow-x-clip bg-ivory pt-24 pb-24 lg:pt-56 lg:pb-44">
      <div className="shell grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-12 lg:gap-y-20">
        <h2 data-lines className="col-span-2 mb-6 self-end text-section lg:col-span-4 lg:mb-0">
          A Glimpse of Sweetness.
        </h2>
        {gallery.map((g) => (
          <figure key={g.image} className={`min-w-0 ${g.place}`} data-drift={g.drift}>
            <div data-unveil className={`group overflow-hidden bg-beige ${g.ratio}`}>
              <Picture
                name={g.image}
                alt={g.alt}
                sizes={g.sizes}
                className="transition-[scale] duration-1200 ease-silk group-hover:scale-[1.05]"
              />
            </div>
          </figure>
        ))}
      </div>
    </section>
  )
}
