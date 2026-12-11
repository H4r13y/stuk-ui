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

features:
  - icon: 🎨
    title: Eine Quelle, ein Look
    details: Farben, Flächen, Typografie, Radien, Schatten – alles in einer einzigen Token-Datei. Ändere eine Variable, und alle Projekte ziehen mit.
  - icon: 🧩
    title: Framework-unabhängig
    details: Keine Abhängigkeit zu Vue, React oder Blazor. Nur Klassen auf dein HTML. Läuft überall, wo es HTML & CSS gibt.
  - icon: 🌗
    title: Dark & Light
    details: Standardmäßig dunkel (die Marke ist dunkel), mit vollem Light-Modus. Folgt dem System oder per data-theme umschaltbar.
  - icon: ⚙️
    title: Über Tokens anpassbar
    details: Jedes Projekt kann einzelne Tokens überschreiben (z. B. Hintergrundbild oder Breite), ohne die Bibliothek zu verändern.
---

## In 30 Sekunden

```html
<!-- Eine Datei verlinken … -->
<link rel="stylesheet" href="/css/stuk-ui.css" />

<!-- … und Klassen nutzen: -->
<button class="btn">Speichern</button>
<button class="btn ghost">Abbrechen</button>
<span class="chip" data-active="true">Aktiv</span>
```

Diese Doku ist selbst mit StuK UI gestaltet – schalte oben rechts zwischen **Hell** und **Dunkel** um, dann wechseln auch alle Live-Vorschauen mit. Stöber durch die [Komponenten](/components/buttons) oder sieh dir die [Tokens](/guide/theming) an.
