import manifest from '../data/images.json'

type Entry = { width: number; height: number; widths: number[] }
const images = manifest as Record<string, Entry>

interface PictureProps {
  name: string
  alt: string
  /** Rendered width, in the syntax of the img `sizes` attribute */
  sizes: string
  className?: string
}

/** Responsive, lazy WebP. Sizes come from the manifest written by `npm run images`. */
export function Picture({ name, alt, sizes, className = '' }: PictureProps) {
  const entry = images[name]
  if (!entry) throw new Error(`No image named "${name}". Add it to source-images and run npm run images.`)
  const src = (w: number) => `${import.meta.env.BASE_URL}images/${name}-${w}.webp`

  return (
    <img
      src={src(entry.widths[Math.min(1, entry.widths.length - 1)])}
      srcSet={entry.widths.map((w) => `${src(w)} ${w}w`).join(', ')}
      sizes={sizes}
      width={entry.width}
      height={entry.height}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`h-full w-full object-cover ${className}`}
    />
  )
}
