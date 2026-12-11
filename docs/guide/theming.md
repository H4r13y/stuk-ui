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

## Markenfarben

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

| Token | Wert | | Token | Wert |
| --- | --- |-| --- | --- |
| `--bg` | `#0a0b0d` | | `--text` | `#eaecee` |
| `--surface` | `#0f1114` | | `--text-strong` | `#ffffff` |
| `--surface-2` | `#0f1013` | | `--text-muted` | `#a7abb2` |
| `--surface-3` | `#16181f` | | `--text-dim` | `#cfd3d9` |
| `--surface-4` | `#171a22` | | `--error` | `#e5484d` |
| `--header-bg` | `rgba(11,12,14,.87)` | | | |

## Rahmen, Radien, Schatten

| Token | Wert | | Token | Wert |
| --- | --- |-| --- | --- |
| `--border` | `#262932` | | `--radius` | `16px` |
| `--border-hairline` | `rgba(255,255,255,.08)` | | `--radius-md` | `12px` |
| `--border-soft` | `rgba(255,255,255,.10)` | | `--radius-sm` | `10px` |
| `--border-strong` | `rgba(255,255,255,.13)` | | `--radius-pill` | `999px` |
| `--border-input` | `rgba(255,255,255,.16)` | | `--shadow` | tiefer Schatten |

## Typografie & Layout

| Token | Wert |
| --- | --- |
| `--font-sans` | `system-ui, …` |
| `--font-size` | `16px` |
| `--line-height` | `1.6` |
| `--letter-spacing` | `0.2px` |
| `--container` | `1220px` |
| `--container-pad` | `24px` |
| `--header-h` | `72px` |

## Weitere Tokens

| Gruppe | Tokens |
| --- | --- |
| Hintergrundbild | `--bg-image`, `--bg-blur` |
| Z-Index | `--z-header` (1000), `--z-sticky` (1200), `--z-modal` (9999) |
| Motion | `--transition` (`0.2s ease`) |
| Button-Schatten | `--shadow-btn` |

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

## Hinweise

- **Dark by default:** Das System setzt `color-scheme: dark`. Setze zusätzlich das Meta-Tag `<meta name="color-scheme" content="dark">`.
- **Header-Offset:** `layout.css` setzt `body { padding-top: var(--header-h) }` für den fixierten Header. Projekte ohne Header überschreiben das gefahrlos mit `body { padding-top: 0 }`.
