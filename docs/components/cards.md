# Cards

`.card` ist eine Inhaltskarte mit feiner Kante und sanftem Hover-Lift. Über `data-variant="0"` bis `"3"` bekommt sie unterschiedlich platzierte Marken-Verlaufsschimmer – praktisch, um eine Liste von Karten optisch zu variieren.

## Varianten

<Demo layout="block" padded code='
<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px">
  <div class="card" data-variant="0"><h3>Variante 0</h3><div class="body"><p class="sub">Verlauf oben links</p></div></div>
  <div class="card" data-variant="1"><h3>Variante 1</h3><div class="body"><p class="sub">Verlauf oben rechts</p></div></div>
  <div class="card" data-variant="2"><h3>Variante 2</h3><div class="body"><p class="sub">Verlauf oben mittig</p></div></div>
  <div class="card" data-variant="3"><h3>Variante 3</h3><div class="body"><p class="sub">Blau/Rot getauscht</p></div></div>
</div>
' />

## Einzelne Karte

<Demo layout="block" padded code='
<div class="card" data-variant="1" style="max-width:360px">
  <h3>Sommerfest 2026</h3>
  <div class="body">
    <p class="sub">Ein Abend mit Musik, Grill und guter Laune im Vereinsgarten.</p>
    <button class="btn sm" style="margin-top:12px">Details</button>
  </div>
</div>
' />

## Klassen

| Klasse / Attribut | Wirkung |
| --- | --- |
| `.card` | Basis – Rahmen, Radius, Hover-Lift |
| `[data-variant="0–3"]` | rotierende Marken-Verlaufsflächen |
| `.card .body` | Inhaltsbereich mit Abstand nach oben |

## Variante zyklisch vergeben

In einer Liste gibst du die Variante meist aus dem Index:

```html
<!-- Vue -->
<div v-for="(e, i) in events" class="card" :data-variant="i % 4">…</div>
```

```razor
@* Blazor *@
<div class="card" data-variant="@(i % 4)">…</div>
```
