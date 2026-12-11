# Layout & Navigation

Das Seitengerüst: zentrierter `.container`, fixierter Kopf mit Navigation (`.site-header`), Footer und ein Hintergrundbild-Layer (`.bg`). Auf Mobilgeräten kann die Navigation per `.has-bottom-nav` an den unteren Rand wandern.

## Header / Navigation

<Demo layout="block" padded="false" bg="bg" code='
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
</header>
' />

::: tip Hinweis
Im echten Einsatz ist `.site-header` **fixiert** (`position: fixed`). In dieser Vorschau ist sie nur auf `static` gesetzt, damit sie im Rahmen sichtbar bleibt. Der dazugehörige Offset kommt aus `body { padding-top: var(--header-h) }`.
:::

## Container

`.container` zentriert Inhalt und begrenzt die Breite auf `--container` (1220px) mit seitlichem Padding.

<Demo layout="block" padded bg="bg" code='
<div class="container" style="border:1px dashed var(--border-strong);border-radius:12px;padding:20px">
  <h2>Inhaltsbereich</h2>
  <p class="sub">Alles hier drin ist zentriert und auf die maximale Inhaltsbreite begrenzt.</p>
</div>
' />

## Footer

<Demo layout="block" padded="false" bg="bg" code='
<footer>
  <div class="container">
    <strong class="footer-title">StuK Leipzig</strong>
    <div class="meta-grid">
      <div><strong>Kontakt</strong><p class="sub">kontakt@example.org</p></div>
      <div><strong>Adresse</strong><p class="sub">Musterstraße 1, Leipzig</p></div>
    </div>
  </div>
</footer>
' />

## Klassen

| Klasse | Element |
| --- | --- |
| `.container` | zentrierter Inhalts-Container (max. `--container`) |
| `.bg` | fixierter Hintergrundbild-Layer mit Blur + Verlauf |
| `.site-header` | fixierter Kopf mit Blur-Hintergrund |
| `.site-header .nav` | Flex-Zeile im Header (Höhe `--header-h`) |
| `.site-header nav.primary a` | Navigationslinks (`aria-current="page"` = aktiv) |
| `.site-header .logo` | Logo-Box (80×50) |
| `.site-header .spacer` | schiebt folgende Elemente nach rechts |
| `footer`, `.footer-title`, `.meta-grid` | Footer-Gerüst |
| `.has-bottom-nav` | Navigation unten andocken (Mobile) |

## Grundgerüst einer Seite

```html
<body>
  <div class="bg"></div>

  <header class="site-header">
    <div class="container nav">
      <a class="logo" href="/"><img src="/logo.svg" alt="StuK" /></a>
      <nav class="primary">
        <a href="/" aria-current="page">Start</a>
        <a href="/events">Veranstaltungen</a>
      </nav>
      <div class="spacer"></div>
      <a class="btn ghost" href="/login">Login</a>
    </div>
  </header>

  <main class="container">
    <!-- Inhalt -->
  </main>

  <footer>
    <div class="container">…</div>
  </footer>
</body>
```

## Bottom-Nav auf Mobile

Setzt du die Klasse `.has-bottom-nav` auf ein umschließendes Element (bzw. `<body>`), rutscht der Header auf schmalen Bildschirmen (≤ 640px) an den unteren Rand – wie eine App-Tab-Bar.

```html
<body class="has-bottom-nav">
  <header class="site-header"> … </header>
  <main> … </main>
</body>
```
