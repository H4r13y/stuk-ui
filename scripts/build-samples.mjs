/* ============================================================
   StuK UI – Beispiel-Bilder für Galerie/Carousel generieren
   ------------------------------------------------------------
   Erzeugt neutrale, ansprechende „Foto"-Kacheln (4:3, SVG) nach
   docs/public/samples/. Selbst-enthalten, winzig, ohne externe
   Requests – und ohne echte Personenfotos öffentlich zu machen.
   Austausch gegen echte Fotos: einfach <img src> umbiegen.
   ============================================================ */
import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const out = resolve(root, 'docs/public/samples')
mkdirSync(out, { recursive: true })

// [Himmel oben, Himmel unten, Sonne, Hügel vorn, Hügel hinten, Titel]
const scenes = [
  ['#2a1a3a', '#bc2b25', '#ffd9a0', '#1a1020', '#3a1530', 'Sommerfest'],
  ['#0b1b3a', '#1f5fb0', '#dfeeff', '#071226', '#0f2a52', 'Klubabend'],
  ['#07231f', '#139b7a', '#c9fff0', '#04140f', '#0a3028', 'Open Air'],
  ['#1a1030', '#6b3fb0', '#e8d9ff', '#0e0820', '#271545', 'Konzert'],
  ['#301016', '#bc2b25', '#ffe0cf', '#1a0a0d', '#243a5c', 'Jubiläum'],
  ['#20260a', '#8aa02a', '#f2ffcf', '#10140a', '#2a3310', 'Clubfahrt']
]

function scene([skyTop, skyBot, sun, hillFront, hillBack, title], i) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360" width="480" height="360" role="img" aria-label="${title}">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="360" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${skyTop}"/><stop offset="1" stop-color="${skyBot}"/>
    </linearGradient>
    <radialGradient id="glow" cx="340" cy="120" r="150" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${sun}" stop-opacity="0.9"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="vig" x1="0" y1="0" x2="0" y2="360" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#000" stop-opacity="0.18"/><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.28"/>
    </linearGradient>
  </defs>
  <rect width="480" height="360" fill="url(#sky)"/>
  <rect width="480" height="360" fill="url(#glow)"/>
  <circle cx="340" cy="122" r="46" fill="${sun}" opacity="0.95"/>
  <path d="M0 250 C 120 200 200 240 300 220 C 380 205 440 230 480 215 L480 360 L0 360 Z" fill="${hillBack}" opacity="0.9"/>
  <path d="M0 300 C 110 262 190 300 280 286 C 370 272 430 300 480 288 L480 360 L0 360 Z" fill="${hillFront}"/>
  <rect width="480" height="360" fill="url(#vig)"/>
  <g>
    <rect x="18" y="312" width="${58 + title.length * 8}" height="30" rx="15" fill="#000" opacity="0.4"/>
    <text x="34" y="332" font-family="system-ui, Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#fff">${title}</text>
  </g>
  <text x="462" y="30" text-anchor="end" font-family="system-ui, Arial, sans-serif" font-size="12" fill="#fff" opacity="0.5">Beispiel ${i + 1}</text>
</svg>
`
}

scenes.forEach((s, i) => {
  writeFileSync(resolve(out, `${i + 1}.svg`), scene(s, i))
})
console.log(`✓ ${scenes.length} Beispiel-Bilder -> docs/public/samples/`)
