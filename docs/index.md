---
layout: home

hero:
  name: StuK UI
  text: Eine Design-Sprache für alle StuK-Projekte
  tagline: Reines CSS + Design-Tokens. Einmal einbinden – in Nuxt, Blazor/.NET, WordPress oder plain HTML. Denn am Ende ist alles HTML & CSS.
  actions:
    - theme: brand
      text: Schnellstart
      link: /guide/getting-started
    - theme: alt
      text: Komponenten ansehen
      link: /components/buttons

features:
  - icon: 🎨
    title: Eine Quelle, ein Look
    details: Farben, Flächen, Typografie, Radien, Schatten – alles in einer einzigen Token-Datei. Ändere eine Variable, und alle Projekte ziehen mit.
  - icon: 🧩
    title: Framework-unabhängig
    details: Keine Abhängigkeit zu Vue, React oder Blazor. Nur Klassen auf dein HTML. Läuft überall, wo es HTML & CSS gibt.
  - icon: 🌗
    title: Dark by default
    details: Das Design ist dunkel gestaltet (color-scheme dark) – passend zur StuK-Marke, mit abgestimmten Kontrasten.
  - icon: ⚙️
    title: Über Tokens anpassbar
    details: Jedes Projekt kann einzelne Tokens überschreiben (z. B. Hintergrundbild oder Breite), ohne die Bibliothek zu verändern.
---

## Warum das Ganze?

Dieselbe Design-Sprache lag bisher **als Kopie in jedem Projekt** – fünfmal derselbe `stuk-design`-Ordner. Ändert man etwas, muss man es überall nachziehen. StuK UI dreht das um: die CSS lebt an **einer** Stelle, versioniert und dokumentiert. Jedes Projekt bindet sie ein statt sie zu kopieren.

<div class="lang-pills">
  <span>Nuxt / Vue</span>
  <span>Blazor / .NET</span>
  <span>WordPress / PHP</span>
  <span>plain HTML</span>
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

Für JS-Projekte geht es per npm – Details im [Schnellstart](/guide/getting-started).
