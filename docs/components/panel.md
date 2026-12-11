# Panel

`.panel` ist eine Glasfläche mit Weichzeichner (Backdrop-Blur), heller Kante und tiefem Schatten. Gedacht für hervorgehobene Inhaltsblöcke, die über dem Hintergrund schweben.

## Beispiel

<Demo layout="block" padded code='
<div class="panel">
  <h3>Nächster Klubabend</h3>
  <p class="sub">Freitag, 19:00 Uhr · Vereinsheim</p>
  <button class="btn sm">Anmelden</button>
</div>
' />

## Mit Formular

Panels rahmen gut kompakte Formulare oder Info-Boxen ein.

<Demo layout="block" padded code='
<div class="panel">
  <h3>Newsletter</h3>
  <p class="sub">Bleib auf dem Laufenden.</p>
  <div class="input" style="margin:12px 0">
    <label>E-Mail</label>
    <input type="email" placeholder="du@example.org" />
  </div>
  <button class="btn">Abonnieren</button>
</div>
' />

## Eigenschaften

| Eigenschaft | Wert (aus Tokens) |
| --- | --- |
| Hintergrund | heller Glas-Verlauf + `backdrop-filter: blur()` |
| Rahmen | `--border-strong` |
| Radius | `--radius` (16px) |
| Schatten | `--shadow` |
| Innenabstand | `22px` |

## Nutzung

```html
<div class="panel">
  <h3>Titel</h3>
  <p class="sub">Beschreibung</p>
  <button class="btn sm">Aktion</button>
</div>
```
