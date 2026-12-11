/* ============================================================
   StuK UI – Favicon aus dem echten StuK-Logo bauen
   ------------------------------------------------------------
   Liest docs/public/logo.svg (überwiegend weiß, für dunklen
   Grund gemacht) und setzt es zentriert auf eine dunkle,
   abgerundete Kachel -> docs/public/favicon.svg. So bleibt das
   Logo sowohl im hellen als auch im dunklen Browser-Tab sichtbar
   und dient zugleich als Nav-Logo der Doku.
   ============================================================ */
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const src = readFileSync(resolve(root, 'docs/public/logo.svg'), 'utf8')

// viewBox des Logos
const vb = (src.match(/viewBox="([^"]+)"/) || [])[1] || '0 0 63.446525 36.171303'
const [, , vw, vh] = vb.split(/\s+/).map(Number)

// Zeichnungs-Inhalt zwischen <svg …> und </svg>, von Inkscape-Ballast befreit
const openEnd = src.indexOf('>', src.indexOf('<svg'))
let inner = src.slice(openEnd + 1, src.lastIndexOf('</svg>'))
inner = inner
  .replace(/<\?xml[\s\S]*?\?>/g, '')
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/<metadata[\s\S]*?<\/metadata>/g, '')
  .replace(/<sodipodi:namedview[\s\S]*?<\/sodipodi:namedview>/g, '')
  .replace(/<sodipodi:namedview[^>]*\/>/g, '')
  .replace(/\s(?:inkscape|sodipodi):[\w-]+="[^"]*"/g, '')
  .trim()

// Platzierung: in 64×64 mit 7px Rand einpassen, zentriert
const pad = 7
const box = 64 - pad * 2
const s = Math.min(box / vw, box / vh)
const tx = (64 - vw * s) / 2
const ty = (64 - vh * s) / 2

const out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="StuK">
  <rect x="2" y="2" width="60" height="60" rx="15" fill="#121418"/>
  <rect x="2.75" y="2.75" width="58.5" height="58.5" rx="14.25" fill="none" stroke="#ffffff" stroke-opacity="0.16" stroke-width="1.5"/>
  <g transform="translate(${tx.toFixed(3)}, ${ty.toFixed(3)}) scale(${s.toFixed(5)})">
${inner}
  </g>
</svg>
`
writeFileSync(resolve(root, 'docs/public/favicon.svg'), out)
console.log(`✓ docs/public/favicon.svg aus logo.svg (scale ${s.toFixed(4)}, ${out.length} B)`)
