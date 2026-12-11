/* ============================================================
   StuK UI – Claude-Design (DesignSync) Preview-Karten bauen
   ------------------------------------------------------------
   Erzeugt pro Komponente eine eigenständige Preview-HTML unter
   designsync/components/<name>.html. Jede Datei:
     • beginnt mit einem  <!-- @dsCard group="…" -->  Marker
       (daraus baut die Claude-Design-Oberfläche die Karten-Index),
     • bettet das minifizierte stuk-ui-Bundle inline ein, rendert
       also vollständig standalone im Design-System-Projekt.

   Push danach (sobald /design-login einmal autorisiert ist):
     DesignSync finalize_plan  (writes: components/*.html, localDir: designsync)
     DesignSync write_files    (je localPath)
   ============================================================ */
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const css = readFileSync(resolve(root, 'dist/stuk-ui.min.css'), 'utf8')
const outDir = resolve(root, 'designsync/components')
mkdirSync(outDir, { recursive: true })

/** group -> Abschnittslabel in der Claude-Design-Oberfläche */
const GROUP = 'StuK UI'

/** Jede Komponente: eigenständiges Markup + Layout (row|block) */
const components = {
  buttons: {
    subtitle: 'Verlauf / Ghost / Primary / klein',
    layout: 'row',
    html: `
      <button class="btn">Speichern</button>
      <button class="btn ghost">Abbrechen</button>
      <button class="btn primary">Bestätigen</button>
      <button class="btn sm">Klein</button>`
  },
  chips: {
    subtitle: 'Filter / Tags, aktiver Zustand',
    layout: 'row',
    html: `
      <span class="chip">Alle</span>
      <span class="chip" data-active="true">Veranstaltungen</span>
      <span class="chip">Mitglieder</span>
      <span class="chip">Archiv</span>`
  },
  panel: {
    subtitle: 'Glas-Panel mit Blur',
    layout: 'block',
    html: `
      <div class="panel">
        <h3>Nächster Klubabend</h3>
        <p class="sub">Freitag, 19:00 Uhr · Vereinsheim</p>
        <button class="btn sm">Anmelden</button>
      </div>`
  },
  cards: {
    subtitle: 'Karten mit rotierenden Verläufen (data-variant 0–3)',
    layout: 'block',
    html: `
      <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px">
        <div class="card" data-variant="0"><h3>Variante 0</h3><div class="body"><p class="sub">Verlauf oben links</p></div></div>
        <div class="card" data-variant="1"><h3>Variante 1</h3><div class="body"><p class="sub">Verlauf oben rechts</p></div></div>
        <div class="card" data-variant="2"><h3>Variante 2</h3><div class="body"><p class="sub">Verlauf mittig</p></div></div>
        <div class="card" data-variant="3"><h3>Variante 3</h3><div class="body"><p class="sub">Blau/Rot getauscht</p></div></div>
      </div>`
  },
  badges: {
    subtitle: 'Pill-Badge mit Dot + Date-Badge',
    layout: 'row',
    html: `
      <span class="badge"><span class="dot"></span> Live</span>
      <span class="badge">Entwurf</span>
      <span class="date-badge"><b>FR 18.07.</b><small>19:00 Uhr</small></span>`
  },
  forms: {
    subtitle: 'Formular-Grid + Felder',
    layout: 'block',
    html: `
      <form class="form">
        <div class="input"><label>Vorname</label><input type="text" placeholder="Max" /></div>
        <div class="input"><label>Nachname</label><input type="text" placeholder="Mustermann" /></div>
        <div class="input" style="grid-column:1/-1"><label>Nachricht</label><textarea placeholder="Deine Nachricht …"></textarea></div>
        <div class="input" style="grid-column:1/-1"><button class="btn">Absenden</button></div>
      </form>`
  },
  gallery: {
    subtitle: 'Responsives Bild-Grid mit Platzhaltern',
    layout: 'block',
    html: `
      <div class="gallery">
        <div class="ph"></div><div class="ph"></div><div class="ph"></div><div class="ph"></div>
      </div>`
  },
  layout: {
    subtitle: 'Fixierter Header mit Navigation',
    layout: 'block',
    html: `
      <header class="site-header" style="position:static">
        <div class="container nav">
          <div class="logo">StuK</div>
          <nav class="primary">
            <a href="#" aria-current="page">Start</a>
            <a href="#">Veranstaltungen</a>
            <a href="#">Über uns</a>
          </nav>
          <div class="spacer"></div>
          <a class="btn ghost" href="#">Login</a>
        </div>
      </header>`
  }
}

function page(name, def) {
  const rootCss =
    def.layout === 'row'
      ? '.wrap{display:flex;flex-wrap:wrap;gap:14px;align-items:center}'
      : '.wrap{display:block}'
  return `<!-- @dsCard group="${GROUP}" -->
<!doctype html>
<html lang="de" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>StuK UI – ${name}</title>
<style>
${css}
:root{--bg-image:none}
html,body{margin:0}
body{padding:28px;background:var(--bg);color:var(--text);font-family:var(--font-sans)}
${rootCss}
</style>
</head>
<body><div class="wrap">${def.html.trim()}</div></body>
</html>
`
}

const index = []
for (const [name, def] of Object.entries(components)) {
  const file = resolve(outDir, `${name}.html`)
  writeFileSync(file, page(name, def))
  index.push({ name, path: `components/${name}.html`, subtitle: def.subtitle })
  console.log(`✓ designsync/components/${name}.html`)
}
// Hilfs-Manifest (praktisch für den register_assets-Aufruf, falls nötig)
writeFileSync(resolve(root, 'designsync/cards.json'), JSON.stringify({ group: GROUP, cards: index }, null, 2))
console.log(`\n${index.length} Karten erzeugt. localDir=designsync, writes=components/*.html`)
