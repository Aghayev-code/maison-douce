import { useRef } from 'react'
import type { Product } from '../data/products'
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap'
import { orderUrl } from '../lib/whatsapp'
import { Picture } from './Picture'

const categoryNames = {
  cakes: 'Signature cake',
  pastries: 'French pastry',
  macarons: 'Macarons',
  chocolates: 'Fine chocolate',
} as const

export function ProductCard({ product, sizes }: { product: Product; sizes: string }) {
  const root = useRef<HTMLElement>(null)
  const { contextSafe } = useGSAP({ scope: root })

  // The picture leans in while its frame closes a little: a slow look closer.
  const lean = contextSafe((on: boolean) => {
    if (!matchMedia(`${MOTION_OK} and (hover: hover)`).matches) return
    gsap.to('[data-frame]', {
      clipPath: on ? 'inset(1.5% 2% 1.5% 2%)' : 'inset(0% 0% 0% 0%)',
      duration: on ? 0.9 : 0.6,
      overwrite: 'auto',
    })
    gsap.to('img', { scale: on ? 1.06 : 1, duration: on ? 1.2 : 0.8, overwrite: 'auto' })
  })

  return (
    <article
      ref={root}
      onPointerEnter={() => lean(true)}
      onPointerLeave={() => lean(false)}
      className="flex h-full flex-col"
    >
      <div data-frame className="aspect-[4/5] overflow-hidden bg-beige">
        <Picture name={product.image} alt={product.alt} sizes={sizes} />
      </div>
      <h3 className="mt-5 text-title">{product.name}</h3>
      <p className="mt-2 text-espresso/80">{product.description}</p>
      <dl className="mt-4 flex items-baseline justify-between gap-4 border-t border-gold/60 pt-3 text-[0.9375rem]">
        <dt className="sr-only">Category</dt>
        <dd className="text-espresso/80">{categoryNames[product.category]}</dd>
        <dt className="sr-only">Sample price</dt>
        <dd className="text-right tabular-nums">
          <span className="font-medium">{product.price} AZN</span>{' '}
          <span className="block text-espresso/80 sm:inline">{product.unit}</span>
        </dd>
      </dl>
      <a
        href={orderUrl(product.name)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-cocoa mt-5 w-full px-4"
      >
        Order on WhatsApp<span className="sr-only">: {product.name}</span>
      </a>
    </article>
  )
}
