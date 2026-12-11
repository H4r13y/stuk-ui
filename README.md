# StuK UI

**Die gemeinsame, framework-unabhängige Design-Sprache aller StuK-Projekte.**
Reines CSS + Design-Tokens – nutzbar in **Nuxt/Vue, Blazor/.NET, WordPress oder plain HTML**. Denn am Ende ist alles HTML & CSS.

> Entstanden aus dem mehrfach kopierten `stuk-design`-Ordner. Statt die CSS in jedes Projekt zu kopieren, lebt sie jetzt an *einer* Stelle, versioniert und dokumentiert.

---

## Was ist drin?

| Layer | Datei (Quelle) | Standalone-Bundle | Inhalt |
| --- | --- | --- | --- |
| **Tokens** | `src/tokens.css` | `dist/stuk-ui-tokens.css` | Single Source of Truth – alle CSS-Variablen |
| **Base** | `src/base.css` | *(in Kern)* | Reset + Grundelemente |
| **Layout** | `src/layout.css` | *(in Kern)* | Container, Header/Nav, Footer, Bottom-Nav, Hintergrund |
| **Components** | `src/components.css` | *(in Kern)* | Buttons, Chips, Panels, Cards, Badges, Formulare … |
| **Kern** | `src/index.css` | `dist/stuk-ui.css` | Tokens + Base + Layout + Components |
| **Corporate** | `src/corporate.css` | `dist/stuk-ui-corporate.css` | Bootstrap-Bridge-Theme (für die Blazor/.NET-Apps) |

Jedes Bundle gibt es als lesbare `.css` und als minifizierte `.min.css`.

---

## Installation

### JS-Projekte (Nuxt, Vite, React …) – per npm

```bash
npm install @stuk/ui
```

```ts
// Nuxt – nuxt.config.ts
export default defineNuxtConfig({
  css: ['@stuk/ui/index.css'],
})
```

```ts
// Vite / React – main.ts
import '@stuk/ui/index.css'
```

### Nicht-JS-Projekte (Blazor, WordPress, plain HTML) – Standalone-Bundle

Eine Datei verlinken – entweder vendored (`dist/stuk-ui.css` ins Projekt kopiert) oder später per CDN:

```html
<link rel="stylesheet" href="/css/stuk-ui.css" />
```

Die drei Blazor-Apps binden zusätzlich die Corporate-Bridge ein:

```html
<link rel="stylesheet" href="/css/stuk-ui.css" />
<link rel="stylesheet" href="/css/stuk-ui-corporate.css" />
```

Nur die Tokens (eigenes Theme darauf bauen):

```css
@import '@stuk/ui/tokens.css';
```

---

## Theming

Die Variablennamen **sind** die Design-Sprache. Überschreibe Tokens **nach** dem Import – ganz ohne die Quelldateien anzufassen:

```css
@import '@stuk/ui/index.css';

:root {
  --bg-image: none;      /* kein Hintergrundbild */
  --container: 1100px;   /* engere Inhaltsbreite  */
}
```

Vollständige Token-Referenz und alle Komponenten: siehe **Doku-Seite** (`npm run docs:dev`).

---

## Entwicklung

```bash
npm install          # Abhängigkeiten
npm run build        # Standalone-Bundles nach dist/ bauen
npm run docs:dev     # Doku-Seite lokal (VitePress) starten
npm run docs:build   # Doku statisch bauen (nach docs/.vitepress/dist)
```

- Quelle ist **`src/`** – immer dort editieren, nie in `dist/`.
- `dist/` wird aus `src/` generiert (`npm run build`, esbuild bündelt + minifiziert).

---

## Lizenz

MIT © StuK Leipzig
