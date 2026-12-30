import { useRef } from 'react'
import { site } from '../config/site'
import { useReveal } from '../hooks/useReveal'
import { Picture } from './Picture'

export function Philosophy() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  return (
    <section id="story" ref={root} className="bg-beige">
      <div className="mx-auto grid max-w-[120rem] lg:grid-cols-12">
        <div data-unveil className="aspect-[4/5] overflow-hidden bg-cocoa sm:aspect-[4/3] lg:col-span-6 lg:aspect-auto lg:min-h-[52rem]">
          <Picture
            name="philosophy-chef"
            alt="A pastry chef piping cream onto a tart in a sunlit kitchen"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>

        <div className="flex flex-col justify-between gap-16 px-5 py-16 sm:px-10 lg:col-span-6 lg:py-28 lg:pr-[max(4.5vw,calc((100vw-90rem)/2+4.5rem))] lg:pl-[7vw]">
          <div>
            <h2 data-lines className="text-section">
              Where Passion Becomes Art.
            </h2>
            <p className="mt-8 max-w-[34rem] text-lg leading-[1.7] lg:mt-10">
              At Maison Douce, every creation is a celebration of craftsmanship, imagination and exceptional
              ingredients. Inspired by the traditions of French patisserie, we bring together delicate textures and
              unforgettable flavours.
            </p>
          </div>

          <figure className="relative max-w-[34rem] p-7 sm:p-10">
            {/* Double rule, after the border on a patisserie box lid */}
            <span aria-hidden className="absolute inset-0 border border-gold" />
            <span aria-hidden className="absolute inset-1.5 border border-gold/60" />
            <blockquote className="font-display text-[1.75rem] leading-[1.2] font-medium text-cocoa sm:text-[2.125rem]">
              {site.statement}
            </blockquote>
          </figure>
        </div>
      </div>
    </section>
  )
}
