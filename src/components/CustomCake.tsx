import { useRef } from 'react'
import { useReveal } from '../hooks/useReveal'
import { messages, whatsappUrl } from '../lib/whatsapp'
import { Picture } from './Picture'

export function CustomCake() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  return (
    <section id="custom-cakes" ref={root} className="relative z-10 bg-cocoa text-ivory">
      <div className="shell grid gap-12 py-20 lg:grid-cols-12 lg:items-center lg:gap-5 lg:py-0">
        <div className="lg:col-span-5 lg:py-20">
          <h2 data-lines className="text-section">
            Made Just for Your Moments.
          </h2>
          <p className="mt-8 max-w-[32rem] text-xl leading-relaxed">
            From intimate celebrations to unforgettable occasions, let us create something uniquely yours.
          </p>
          <p className="mt-5 max-w-[32rem] leading-relaxed text-ivory/90">
            Send us the date, the number of guests and the flavours you love. We will talk through designs, sizes
            and timing on WhatsApp.
          </p>
          <a
            href={whatsappUrl(messages.customCake)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ivory mt-10"
          >
            Create Your Cake
          </a>
        </div>
        {/* The picture breaks the band's top and bottom edges on wide screens. */}
        <div className="lg:col-span-6 lg:col-start-7 lg:-my-20">
          <div data-unveil className="aspect-[4/5] overflow-hidden bg-espresso">
            <Picture
              name="custom-cake"
              alt="A tiered celebration cake with delicate decoration"
              sizes="(min-width: 1024px) 46vw, 100vw"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
