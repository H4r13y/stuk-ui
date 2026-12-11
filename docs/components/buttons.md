# Buttons

Die Klasse `.btn` ist der Basis-Button im Markenverlauf (rot → blau). Varianten kombinierst du als zusätzliche Klassen.

## Varianten

<Demo code='
<button class="btn">Speichern</button>
<button class="btn ghost">Abbrechen</button>
<button class="btn primary">Bestätigen</button>
<button class="btn sm">Klein</button>
' />

| Klasse | Wirkung |
| --- | --- |
| `.btn` | Basis – Markenverlauf, Pill-Form, Schatten |
| `.btn.ghost` | Transparent, nur Rahmen (sekundäre Aktion) |
| `.btn.primary` | Solide Markenfarbe (bestätigende Aktion) |
| `.btn.sm` | Kompakte Variante |

## Als Link

`.btn` funktioniert auf `<button>` genauso wie auf `<a>` – praktisch für Navigation.

<Demo code='
<a class="btn" href="#">Zur Anmeldung</a>
<a class="btn ghost" href="#">Mehr erfahren</a>
' />

## Mit Icon / Text

Der Button ist ein `inline-flex` mit `gap` – Icon und Text sitzen automatisch sauber nebeneinander.

<Demo code='
<button class="btn"><span>➜</span> Weiter</button>
<button class="btn ghost">Teilen <span>↗</span></button>
' />

## Nutzung

```html
<button class="btn">Speichern</button>
<button class="btn ghost">Abbrechen</button>
<button class="btn primary">Bestätigen</button>
<button class="btn sm">Klein</button>
```

Alle Werte (Farbe, Radius, Schatten) stammen aus den [Tokens](/guide/theming) – überschreibst du `--brand-red`, ändern sich alle Buttons mit.
