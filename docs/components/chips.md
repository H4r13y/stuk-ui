# Chips

`.chip` ist ein kompaktes Pill-Element für Filter und Tags. Den aktiven Zustand steuerst du über `data-active="true"` (oder die Klasse `.active-chip`).

## Beispiel

<Demo code='
<span class="chip">Alle</span>
<span class="chip" data-active="true">Veranstaltungen</span>
<span class="chip">Mitglieder</span>
<span class="chip">Archiv</span>
' />

## Klassen

| Klasse / Attribut | Wirkung |
| --- | --- |
| `.chip` | Basis – Pill mit Rahmen, dezente Fläche |
| `[data-active="true"]` | aktiver Zustand (Markenblau, heller Rand) |
| `.active-chip` | Alternative zum Daten-Attribut, gleiche Wirkung |

## Als Filterleiste

Chips sind `inline-flex` mit `gap` – ideal für eine horizontale Filterzeile. Für Buttons, die wirklich klicken, nutze `<button class="chip">`.

<Demo code='
<button class="chip" data-active="true">2026</button>
<button class="chip">2025</button>
<button class="chip">2024</button>
<button class="chip">Älter</button>
' />

## Nutzung

```html
<span class="chip">Alle</span>
<span class="chip" data-active="true">Veranstaltungen</span>
<span class="chip">Archiv</span>
```

Den aktiven Zustand setzt dein Framework (Vue/Blazor/JS) dynamisch per `data-active`.
