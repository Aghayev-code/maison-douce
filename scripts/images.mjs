/**
 * Turns the pictures in source-images/ into optimised WebP for the site.
 *   npm run images
 * File names decide the slot: product-truffles.png fills "product-truffles".
 * Files in source-images/interim fill a slot only until a final picture exists.
 * hero-*.png must already have a transparent background.
 */
import { mkdir, readdir, rm, readFile, writeFile } from 'node:fs/promises'
import { parse } from 'node:path'
import sharp from 'sharp'

const SRC = 'source-images'
const OUT = 'public/images'
const MANIFEST = 'src/data/images.json'
const WIDTHS = [480, 800, 1200, 1600]
const HERO_WIDTHS = [480, 640, 900]

await rm(OUT, { recursive: true, force: true })
await mkdir(OUT, { recursive: true })
const manifest = JSON.parse(await readFile(MANIFEST, 'utf8').catch(() => '{}'))
const list = async (dir) =>
  (await readdir(`${SRC}/${dir}`).catch(() => [])).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).map((f) => dir + f)
const finals = await list('')
const done = new Set(finals.map((f) => parse(f).name))
const files = [...finals, ...(await list('interim/')).filter((f) => !done.has(parse(f).name))]

async function dessert(file, name) {
  const cut = await sharp(`${SRC}/${file}`).ensureAlpha().trim({ threshold: 8 }).toBuffer()
  const clear = { r: 0, g: 0, b: 0, alpha: 0 }
  const square = await sharp(cut).resize(860, 860, { fit: 'contain', background: clear })
    .extend({ top: 20, bottom: 20, left: 20, right: 20, background: clear }).png().toBuffer()
  await Promise.all(
    HERO_WIDTHS.map((w) => sharp(square).resize(w).webp({ quality: 80, alphaQuality: 85 }).toFile(`${OUT}/${name}-${w}.webp`)),
  )

  // Soft cast shadow: the silhouette in espresso, padded by 15% and blurred.
  const alpha = await sharp(square).resize(197, 197).extractChannel('alpha').toBuffer()
  const blurred = await sharp(alpha).extend({ top: 30, bottom: 29, left: 30, right: 29, background: '#000' })
    .blur(9).extractChannel(0).raw().toBuffer()
  await sharp({ create: { width: 256, height: 256, channels: 3, background: '#1d120d' } })
    .joinChannel(blurred, { raw: { width: 256, height: 256, channels: 1 } })
    .webp({ quality: 70 }).toFile(`${OUT}/${name}-shadow.webp`)
}

async function photo(file, name) {
  const image = sharp(`${SRC}/${file}`).rotate()
  const { data, info } = await image.toBuffer({ resolveWithObject: true })
  const widths = [...new Set(WIDTHS.map((w) => Math.min(w, info.width)))]
  await Promise.all(widths.map((w) => sharp(data).resize(w).webp({ quality: 74 }).toFile(`${OUT}/${name}-${w}.webp`)))
  manifest[name] = { width: info.width, height: info.height, widths }
}

for (const file of files) {
  const { name } = parse(file)
  await (name.startsWith('hero-') ? dessert : photo)(file, name)
  console.log(name)
}
await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
