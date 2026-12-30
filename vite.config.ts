import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // The 3D stack is one lazy chunk, requested only by capable devices.
  build: { chunkSizeWarningLimit: 1000 },
})
