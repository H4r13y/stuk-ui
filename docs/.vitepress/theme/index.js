import DefaultTheme from 'vitepress/theme'
import Demo from './Demo.vue'
import './custom.css'

/**
 * StuK-UI-Doku-Theme.
 * Wichtig: Wir laden die Bibliothek NICHT global in die Doku-Seite
 * (sie würde body, Überschriften usw. der Doku überschreiben). Jede
 * Live-Vorschau lädt stuk-ui.css isoliert in ihrem eigenen <iframe>
 * (siehe Demo.vue) – so bleibt die Doku-Oberfläche sauber und zeigt
 * die Komponenten trotzdem 1:1 echt gerendert.
 */
export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Demo', Demo)
  }
}
