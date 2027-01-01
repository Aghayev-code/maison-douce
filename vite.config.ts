import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/** Fetch the two text fonts with the stylesheet instead of after it. */
const preloadFonts: Plugin = {
  name: 'preload-fonts',
  transformIndexHtml: {
    order: 'post',
    handler: (_, { bundle }) =>
      Object.keys(bundle ?? {})
        .filter((f) => /(cormorant-garamond|dm-sans)-latin-wght.*\.woff2$/.test(f))
        .map((f) => ({
          tag: 'link',
          attrs: { rel: 'preload', as: 'font', type: 'font/woff2', crossorigin: true, href: `/maison-douce/${f}` },
          injectTo: 'head',
        })),
  },
}

export default defineConfig({
  // GitHub Pages serves the site from this folder. Use '/' on a domain of its own.
  base: '/maison-douce/',
  plugins: [react(), tailwindcss(), preloadFonts],
  // The 3D stack is one lazy chunk, requested only by capable devices.
  build: { chunkSizeWarningLimit: 1000 },
})
