import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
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

// Folder the site is served from. "/" for the live domain root; staging uses a subfolder:
//   npm run build:staging  ->  BASE_PATH=/janathagarrage/
const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/').replace(/^\/?/, '/')

// Writes dist/.htaccess from htaccess.template with the right folder for 404.html.
const htaccess = () => ({
  name: 'htaccess',
  apply: 'build',
  closeBundle() {
    const tpl = readFileSync(join(root, 'htaccess.template'), 'utf8')
    writeFileSync(join(root, 'dist', '.htaccess'), tpl.replaceAll('__BASE__', base))
  },
})

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), htaccess()],
  build: { rollupOptions: { input: findPages(root) } },
})
