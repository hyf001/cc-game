import { resolve } from "node:path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  base: process.env.VITE_BASE_PATH || "/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "src"),
    },
  },
  build: {
    rollupOptions: {
      input: {
        portal: resolve(import.meta.dirname, "index.html"),
        snake: resolve(import.meta.dirname, "games/snake/index.html"),
        inkArena: resolve(import.meta.dirname, "games/ink-arena/index.html"),
        paperCutting: resolve(import.meta.dirname, "games/paper-cutting/index.html"),
      },
    },
  },
})
