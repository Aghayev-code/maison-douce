export interface GalleryItem {
  image: string
  alt: string
  /** Position on the 2 column (phone) and 12 column (desktop) grid */
  place: string
  ratio: string
  sizes: string
  /** Pixels of scroll drift on wide screens */
  drift?: number
}

export const gallery: GalleryItem[] = [
  {
    image: 'gallery-1-wide',
    alt: 'A patisserie counter filled with cakes and tarts',
    place: 'col-span-2 lg:col-span-8',
    ratio: 'aspect-[16/10]',
    sizes: '(min-width: 1024px) 62vw, 100vw',
  },
  {
    image: 'gallery-2-tall',
    alt: 'Melted chocolate being poured',
    place: 'lg:col-span-3',
    ratio: 'aspect-[3/4]',
    sizes: '(min-width: 1024px) 23vw, 50vw',
    drift: 24,
  },
  {
    image: 'gallery-3-square',
    alt: 'Croissant layers up close',
    place: 'mt-10 lg:col-span-4 lg:mt-28',
    ratio: 'aspect-square',
    sizes: '(min-width: 1024px) 31vw, 50vw',
  },
  {
    image: 'gallery-4-tall',
    alt: 'A berry tart being finished by hand',
    place: 'col-span-2 lg:col-span-5',
    ratio: 'aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5]',
    sizes: '(min-width: 1024px) 39vw, 100vw',
    drift: 40,
  },
  {
    image: 'gallery-6-wide',
    alt: 'A dusted choux pastry seen from the side',
    place: 'col-span-2 lg:col-span-7 lg:col-start-2',
    ratio: 'aspect-[16/9]',
    sizes: '(min-width: 1024px) 54vw, 100vw',
  },
  {
    image: 'gallery-5-square',
    alt: 'A macaron beside a cup of coffee',
    place: 'col-start-2 lg:col-span-3 lg:col-start-10 lg:self-end',
    ratio: 'aspect-square',
    sizes: '(min-width: 1024px) 23vw, 50vw',
    drift: 20,
  },
]
