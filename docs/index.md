---
layout: home

hero:
  name: StuK UI
  text: Eine Design-Sprache für alle StuK-Projekte
  tagline: Reines CSS + Design-Tokens. Einmal einbinden – in Nuxt, Blazor/.NET, WordPress oder plain HTML. Denn am Ende ist alles HTML & CSS.
  actions:
    - theme: brand
      text: Komponenten ansehen
      link: /components/buttons
    - theme: alt
      text: Theming & Tokens
      link: /guide/theming
---

## Komponenten

<div class="comp-grid">
  <a class="comp-card" href="/components/buttons"><span class="comp-ico">🔘</span><strong>Buttons</strong><small>Verlauf · Ghost · Primary · klein</small></a>
  <a class="comp-card" href="/components/chips"><span class="comp-ico">🏷️</span><strong>Chips</strong><small>Filter & Tags, aktiver Zustand</small></a>
  <a class="comp-card" href="/components/panel"><span class="comp-ico">🪟</span><strong>Panel</strong><small>Glasfläche mit Blur</small></a>
  <a class="comp-card" href="/components/cards"><span class="comp-ico">🗂️</span><strong>Cards</strong><small>Karten mit Verlaufs-Varianten</small></a>
  <a class="comp-card" href="/components/badges"><span class="comp-ico">🔖</span><strong>Badges</strong><small>Status-Pille & Date-Badge</small></a>
  <a class="comp-card" href="/components/forms"><span class="comp-ico">📝</span><strong>Formulare</strong><small>Grid, Felder, Textarea</small></a>
  <a class="comp-card" href="/components/tables"><span class="comp-ico">📊</span><strong>Tabellen</strong><small>Kopf, Zebra, kompakt, responsiv</small></a>
  <a class="comp-card" href="/components/alerts"><span class="comp-ico">💬</span><strong>Alerts</strong><small>Info · Success · Warning · Danger</small></a>
  <a class="comp-card" href="/components/modal"><span class="comp-ico">🪟</span><strong>Modal & Dialog</strong><small>Bestätigung · Vollbild-Alert</small></a>
  <a class="comp-card" href="/components/gallery"><span class="comp-ico">🖼️</span><strong>Galerie & Lightbox</strong><small>Fotos + Vollbild</small></a>
  <a class="comp-card" href="/components/carousel"><span class="comp-ico">🎠</span><strong>Carousel</strong><small>Scroll-Snap, Pfeile, Swipe</small></a>
  <a class="comp-card" href="/components/layout"><span class="comp-ico">🧱</span><strong>Layout & Navigation</strong><small>Container, Header, Footer</small></a>
</div>

## In 30 Sekunden

```html
<!-- Eine Datei verlinken … -->
<link rel="stylesheet" href="/css/stuk-ui.css" />

<!-- … und Klassen nutzen: -->
<button class="btn">Speichern</button>
<button class="btn ghost">Abbrechen</button>
<span class="chip" data-active="true">Aktiv</span>
```

Diese Doku ist selbst mit StuK UI gestaltet – schalte oben rechts zwischen **Hell** und **Dunkel** um, dann wechseln auch alle Live-Vorschauen mit. Alles Weitere unter [Theming & Tokens](/guide/theming).
