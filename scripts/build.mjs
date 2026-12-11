/* ============================================================
   StuK UI – Build
   ------------------------------------------------------------
   Bündelt die Quell-CSS (löst @import auf) und erzeugt für jedes
   Einstiegs-Layer eine lesbare und eine minifizierte Standalone-
   Datei unter dist/. Diese dist-Dateien sind das, was Nicht-JS-
   Projekte (Blazor, WordPress, plain HTML) per <link> einbinden –
   bzw. was später via CDN/GitHub-Release ausgeliefert wird.
   ============================================================ */
import { build } from 'esbuild'
import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
mkdirSync(dist, { recursive: true })

/** Einstiegspunkte -> Name des Standalone-Bundles */
const entries = [
  { in: 'src/index.css', out: 'stuk-ui' },            // Kern: Tokens + Base + Layout + Komponenten
  { in: 'src/tokens.css', out: 'stuk-ui-tokens' },    // nur Tokens (eigenes Theme darauf aufbauen)
  { in: 'src/corporate.css', out: 'stuk-ui-corporate' } // Corporate/Bootstrap-Bridge (für die .NET-Apps)
]

const banner = `/*! StuK UI – Standalone Bundle. Generiert aus src/ – NICHT direkt editieren. */\n`

// url(...)-Referenzen auf projektseitige Assets (z.B. das optionale
// Hintergrundbild) sind bewusst extern – sie werden NICHT gebündelt,
// sondern unverändert durchgereicht und vom konsumierenden Projekt
// bereitgestellt (bzw. per Token überschrieben).
const external = [
  '/background.png',
  '*.png', '*.jpg', '*.jpeg', '*.svg', '*.gif', '*.webp',
  '*.woff', '*.woff2', '*.ttf', '*.eot'
]

for (const e of entries) {
  const entryPoints = [resolve(root, e.in)]
  // lesbar
  await build({
    entryPoints,
    bundle: true,
    external,
    outfile: resolve(dist, `${e.out}.css`),
    loader: { '.css': 'css' },
    logLevel: 'warning'
  })
  // minifiziert
  await build({
    entryPoints,
    bundle: true,
    minify: true,
    external,
    outfile: resolve(dist, `${e.out}.min.css`),
    loader: { '.css': 'css' },
    logLevel: 'warning'
  })
  console.log(`✓ dist/${e.out}.css  +  dist/${e.out}.min.css`)
}

// kleine Manifest-Datei für Debug/Transparenz
writeFileSync(
  resolve(dist, 'BUILD.txt'),
  banner + entries.map((e) => `${e.out}.css  <-  ${e.in}`).join('\n') + '\n'
)
console.log('Build fertig.')
