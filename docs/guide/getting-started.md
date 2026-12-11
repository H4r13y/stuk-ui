# Schnellstart

StuK UI ist **reines CSS**. Du bindest eine Datei ein und nutzt Klassen auf deinem HTML – fertig. Es gibt zwei Wege, je nachdem ob dein Projekt einen JS-Build hat:

- **JS-Projekte** (Nuxt, Vite, React …) → per **npm-Paket** `@stuk/ui`
- **Alle anderen** (Blazor/.NET, WordPress, plain HTML) → per **Standalone-Bundle** (`stuk-ui.css`)

Beide Wege liefern exakt dasselbe CSS.

## Was du bekommst

| Datei | Zweck |
| --- | --- |
| `stuk-ui.css` | **Kern** – Tokens + Reset + Layout + alle Komponenten |
| `stuk-ui-tokens.css` | nur die Design-Tokens (eigenes Theme darauf bauen) |
| `stuk-ui-corporate.css` | Corporate-/Bootstrap-Bridge (die StuK-Blazor-Apps) |

Jeweils auch als minifizierte `.min.css`.

## Nuxt / Vue

```bash
npm install @stuk/ui
```

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  css: ['@stuk/ui/index.css'],
  app: { head: { meta: [{ name: 'color-scheme', content: 'dark' }] } },
})
```

## Vite / React

```bash
npm install @stuk/ui
```

```ts
// main.ts / main.tsx – einmal global importieren
import '@stuk/ui/index.css'
```

## Blazor / .NET

.NET hat keinen npm-Workflow fürs Frontend – hier nutzt du das **Standalone-Bundle**. Lege `stuk-ui.css` nach `wwwroot/css/` und verlinke es in `App.razor`:

```razor
<!-- Components/App.razor im <head> -->
<link rel="stylesheet" href="css/stuk-ui.css" />
<link rel="stylesheet" href="css/stuk-ui-corporate.css" />
```

Die zweite Zeile (Corporate-Bridge) nur, wenn deine App auf dem Bootstrap-Theme der StuK-Apps aufbaut.

## WordPress / PHP

Datei nach `wp-content/themes/<dein-theme>/css/stuk-ui.css` kopieren und im Theme einreihen:

```php
// functions.php
add_action('wp_enqueue_scripts', function () {
  wp_enqueue_style('stuk-ui', get_stylesheet_directory_uri() . '/css/stuk-ui.css', [], '0.1.0');
});
```

Oder – ganz ohne Theme-Code – direkt im Header-Template:

```html
<link rel="stylesheet" href="<?php echo get_stylesheet_directory_uri(); ?>/css/stuk-ui.css" />
```

## Plain HTML

```html
<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="dark" />
    <link rel="stylesheet" href="stuk-ui.css" />
  </head>
  <body>
    <div class="container">
      <h1>Hallo StuK</h1>
      <button class="btn">Los geht's</button>
    </div>
  </body>
</html>
```

## Hintergrundbild

Das Layout kann ein unscharfes Hintergrundbild zeichnen (`.bg`). Per Default zeigt das Token `--bg-image` auf `/background.png`. Lege die Datei dorthin **oder** schalte es ab:

```css
:root {
  --bg-image: none;
}
```

## Woher kommt die Datei?

Aktuell wird `stuk-ui.css` aus dem Repo gebaut (`npm run build` → `dist/stuk-ui.css`) und ins jeweilige Projekt kopiert (vendored). Sobald das Paket in einer Registry bzw. als GitHub-Release liegt, geht zusätzlich der Weg über ein CDN (z. B. jsDelivr) – dann reicht ein `<link>` auf die CDN-URL ganz ohne Kopie.

Als Nächstes: [Theming & Tokens →](/guide/theming)
