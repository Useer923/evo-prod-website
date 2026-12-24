import { readFileSync, writeFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import seo from './src/data/seo.json' with { type: 'json' }

// Une page HTML par route (portfolio.html…), avec son titre et sa description : les aperçus de liens
// et les robots ne lisent pas le JavaScript. L'accueil reste index.html.
function pagesHead() {
  let outDir
  return {
    name: 'pages-head',
    apply: (_, env) => env.command === 'build' && !env.isSsrBuild,
    configResolved: config => { outDir = `${config.root}/${config.build.outDir}` },
    closeBundle() {
      const home = readFileSync(`${outDir}/index.html`, 'utf8')
      for (const [route, { title, description }] of Object.entries(seo)) {
        if (route === '/') continue
        // Les textes sont collés tels quels dans des attributs HTML
        if (/["<&]/.test(title + description)) throw new Error(`seo.json, ${route} : caractère interdit (" < &)`)
        const url = `https://evoproductions.fr${route}`
        const html = home
          .replaceAll(seo['/'].title, title)
          .replaceAll(seo['/'].description, description)
          .replaceAll('="https://evoproductions.fr/" />', `="${url}" />`)
        writeFileSync(`${outDir}${route}.html`, html)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), pagesHead()],
})
