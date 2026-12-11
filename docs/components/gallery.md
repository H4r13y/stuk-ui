# Galerie & Lightbox

Ein responsives Bild-Grid (`.gallery`) mit Platzhaltern (`.ph`) und einer nativen `<dialog>`-Lightbox. Das Grid geht von 4 Spalten (Desktop) über 3 auf 2 Spalten (Mobile).

## Galerie

Klick auf eine Kachel öffnet die Lightbox (natives `<dialog>`, kein JS-Framework nötig).

<Demo layout="block" padded bg="surface" code='
<div class="gallery">
  <div class="ph" onclick="document.getElementById(&apos;lb&apos;).showModal()"></div>
  <div class="ph" onclick="document.getElementById(&apos;lb&apos;).showModal()"></div>
  <div class="ph" onclick="document.getElementById(&apos;lb&apos;).showModal()"></div>
  <div class="ph" onclick="document.getElementById(&apos;lb&apos;).showModal()"></div>
</div>
<dialog class="lightbox" id="lb">
  <div class="frame">
    <div class="imgph"></div>
    <div class="cap">
      <span>Sommerfest 2026 – Bild 1</span>
      <button class="btn sm" onclick="document.getElementById(&apos;lb&apos;).close()">Schließen</button>
    </div>
  </div>
</dialog>
' />

## Klassen

| Klasse | Element |
| --- | --- |
| `.gallery` | responsives Grid (4 → 3 → 2 Spalten) |
| `.ph` | Platzhalterkachel (4:3, Marken-Schimmer) |
| `dialog.lightbox` | Lightbox-Dialog (randlos, abgedunkelter Backdrop) |
| `.lightbox .frame` | zentrierter Rahmen um den Inhalt |
| `.lightbox .imgph` | Bild-/Platzhalterfläche (16:9) |
| `.lightbox .cap` | Beschriftungszeile unten |

## Nutzung

Ersetze die `.ph`-Platzhalter durch echte `<img>`-Tags. Die Lightbox ist ein natives `<dialog>` – öffnen mit `showModal()`, schließen mit `close()`.

```html
<div class="gallery">
  <img class="ph" src="/bilder/1.jpg" alt="…" onclick="lb.showModal()" />
</div>

<dialog class="lightbox" id="lb">
  <div class="frame">
    <img class="imgph" src="/bilder/1.jpg" alt="…" />
    <div class="cap">
      <span>Bildtitel</span>
      <button class="btn sm" onclick="lb.close()">Schließen</button>
    </div>
  </div>
</dialog>
```
