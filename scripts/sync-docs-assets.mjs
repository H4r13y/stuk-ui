/* ============================================================
   StuK UI – Doku-Assets synchronisieren
   ------------------------------------------------------------
   Kopiert die gebauten Standalone-Bundles nach docs/public/, damit
   die Live-Vorschauen (Demo.vue lädt /stuk-ui.css im iframe) sowohl
   im `vitepress dev` als auch im Build dieselbe, aktuelle CSS sehen.
   Fällt beim ersten Lauf auf src/ zurück, falls dist/ noch leer ist.
   ============================================================ */
import { mkdirSync, copyFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { build } from 'esbuild'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const pub = resolve(root, 'docs/public')
mkdirSync(pub, { recursive: true })

const dist = resolve(root, 'dist/stuk-ui.css')
const corp = resolve(root, 'dist/stuk-ui-corporate.css')
const target = resolve(pub, 'stuk-ui.css')

if (existsSync(dist)) {
  copyFileSync(dist, target)
  if (existsSync(corp)) copyFileSync(corp, resolve(pub, 'stuk-ui-corporate.css'))
  console.log('✓ docs/public/stuk-ui.css aus dist/ aktualisiert')
} else {
  // dist fehlt noch -> direkt aus src bündeln
  await build({
    entryPoints: [resolve(root, 'src/index.css')],
    bundle: true,
    outfile: target,
    loader: { '.css': 'css' },
    logLevel: 'warning'
  })
  console.log('✓ docs/public/stuk-ui.css direkt aus src/ gebündelt (dist/ war leer)')
}
