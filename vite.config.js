import { readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Multi-page site: every index.html in the project (plus 404.html) is a page.
// Adding a folder with an index.html adds a page; no config change needed.
const root = fileURLToPath(new URL('.', import.meta.url))
const SKIP = new Set(['node_modules', 'dist', 'public', 'src', '.git'])

function findPages(dir, out = {}) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue
    const full = join(dir, name)
    if (statSync(full).isDirectory()) findPages(full, out)
    else if (name === 'index.html' || (dir === root && name === '404.html')) {
      const key = relative(root, full).replace(/\/?index\.html$/, '').replace(/\.html$/, '') || 'home'
      out[key] = full
    }
  }
  return out
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: { rollupOptions: { input: findPages(root) } },
})
