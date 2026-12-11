# Theming & Tokens

Die **Token-Namen sind die Design-Sprache.** Jedes Projekt verwendet dieselben Variablennamen – dadurch sieht alles gleich aus, und ein zentraler Wert ändert alle Projekte mit.

Alle Tokens liegen in `tokens.css` und hängen am `:root`. Du überschreibst sie **nach** dem Import, ohne die Bibliothek anzufassen:

```css
@import '@stuk/ui/index.css';

:root {
  --bg-image: none;      /* kein Hintergrundbild        */
  --container: 1100px;   /* engere Inhaltsbreite        */
  --brand-red: #c33;     /* andere Primärfarbe          */
}
```

## Hell & Dunkel

StuK UI bringt zwei Themes mit. **Dunkel ist der Default** (die Marke ist dunkel). Der Light-Modus greift

- **automatisch**, wenn das System auf hell steht (`prefers-color-scheme: light`) und nichts anderes erzwungen ist, oder
- **explizit** über ein `data-theme`-Attribut am `<html>`:

```html
<html data-theme="light"> … </html>   <!-- erzwingt hell  -->
<html data-theme="dark">  … </html>   <!-- erzwingt dunkel -->
<html>                    … </html>   <!-- folgt dem System -->
```

Ein einfacher Umschalter, der die Wahl merkt:

```js
const root = document.documentElement
const saved = localStorage.getItem('stuk-theme')
if (saved) root.dataset.theme = saved

function toggleTheme() {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light'
  root.dataset.theme = next
  localStorage.setItem('stuk-theme', next)
}
```

::: tip
Diese Doku-Seite nutzt genau diesen Mechanismus – schalte oben rechts zwischen Hell und Dunkel um, und **alle Live-Vorschauen** wechseln mit.
:::

## Markenfarben

Themenunabhängig – in Hell wie Dunkel identisch.

<Demo layout="row" code='
<span class="date-badge"><b>brand-red</b><small>#bc2b25</small></span>
<span style="display:inline-block;width:72px;height:48px;border-radius:10px;background:var(--brand-red)"></span>
<span style="display:inline-block;width:72px;height:48px;border-radius:10px;background:var(--brand-blue)"></span>
<span style="display:inline-block;width:160px;height:48px;border-radius:10px;background:var(--grad)"></span>
' />

| Token | Wert | Verwendung |
| --- | --- | --- |
| `--brand-red` | `#bc2b25` | Primärfarbe |
| `--brand-red-strong` | `#a02f2a` | Hover / aktiv (dunkler) |
| `--brand-blue` | `#243a5c` | Sekundärfarbe |
| `--brand-blue-accent` | `#21304d` | aktive Chips / Highlights |
| `--grad` | `linear-gradient(135deg, …)` | Primär-Buttons, Akzentflächen |

## Flächen & Text

Diese Tokens wechseln je Theme:

| Token | Dark | Light |
| --- | --- | --- |
| `--bg` | `#0a0b0d` | `#f3f4f6` |
| `--surface` | `#0f1114` | `#ffffff` |
| `--surface-2` | `#0f1013` | `#fafbfc` |
| `--surface-3` | `#16181f` | `#eef0f3` |
| `--surface-4` | `#171a22` | `#e6e9ee` |
| `--text` | `#eaecee` | `#1d2024` |
| `--text-strong` | `#ffffff` | `#0a0c0f` |
| `--text-muted` | `#a7abb2` | `#606673` |
| `--text-dim` | `#cfd3d9` | `#3c414a` |

## Rahmen & Schatten (je Theme)

| Token | Dark | Light |
| --- | --- | --- |
| `--border` | `#262932` | `#e3e5ea` |
| `--border-hairline` | `rgba(255,255,255,.08)` | `rgba(12,18,32,.08)` |
| `--border-soft` | `rgba(255,255,255,.10)` | `rgba(12,18,32,.10)` |
| `--border-strong` | `rgba(255,255,255,.13)` | `rgba(12,18,32,.14)` |
| `--border-input` | `rgba(255,255,255,.16)` | `rgba(12,18,32,.20)` |
| `--shadow` | tiefer dunkler Schatten | weicher heller Schatten |

Zusätzlich themenabhängig: `--panel-bg`, `--badge-bg`, `--date-badge-bg`, `--bg-overlay`, `--header-bg`, `--shadow-btn`.

## Radien, Typografie, Layout (themenunabhängig)

| Token | Wert | | Token | Wert |
| --- | --- |-| --- | --- |
| `--radius` | `16px` | | `--font-size` | `16px` |
| `--radius-md` | `12px` | | `--line-height` | `1.6` |
| `--radius-sm` | `10px` | | `--container` | `1220px` |
| `--radius-pill` | `999px` | | `--container-pad` | `24px` |
| `--font-sans` | `system-ui, …` | | `--header-h` | `72px` |

Weiter (themenunabhängig):

- **Status:** `--error` `#e5484d`, `--success` `#3fb950`, `--warning` `#d6a019`, `--info` `#3b82f6`
- **Fokus-Ring:** `--ring` (Marken-Rot, für `:focus-visible`)
- **Tabellen:** `--table-head-bg`, `--table-row-hover`, `--table-zebra` (leiten sich aus `--text` ab und passen sich automatisch an Hell/Dunkel an)
- **Z-Index:** `--z-header` 1000, `--z-sticky` 1200, `--z-modal` 9999 · **Motion:** `--transition` `0.2s ease`

## Nur die Tokens nutzen

Wenn du nur die Design-Sprache willst (eigene Komponenten darauf bauen):

```css
@import '@stuk/ui/tokens.css';

.mein-ding {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  color: var(--text);
}
```

Weil deine Komponenten dieselben Tokens nutzen, machen sie Hell/Dunkel **automatisch** mit.
