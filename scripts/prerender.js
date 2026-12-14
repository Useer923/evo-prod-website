// Après le build : écrit le texte de chaque page dans son HTML, pour les robots qui n'exécutent pas
// le JavaScript. Le <head> (titre, description) est déjà prêt, voir pagesHead dans vite.config.js.
import { readFileSync, writeFileSync } from 'node:fs'
import seo from '../src/data/seo.json' with { type: 'json' }
import { render } from '../dist-ssr/entry-server.js'

const EMPTY = '<div id="root"></div>'

for (const route of Object.keys(seo)) {
  const file = new URL(`../dist${route === '/' ? '/index' : route}.html`, import.meta.url)
  const html = readFileSync(file, 'utf8')
  const out = render(route)
  // React met en tête du rendu les préchargements d'images (à garder, dans <head>) et le <title> (déjà là)
  const [hoisted] = out.match(/^(?:<link [^>]*>|<title>[^<]*<\/title>)*/)
  const body = out.slice(hoisted.length)
  if (!html.includes(EMPTY) || !body.includes('<h1')) throw new Error(`prérendu raté : ${route}`)
  writeFileSync(file, html
    .replace('</head>', () => `${hoisted.replace(/<title>[^<]*<\/title>/g, '')}</head>`)
    .replace(EMPTY, () => `<div id="root" data-route="${route}">${body}</div>`))
}
