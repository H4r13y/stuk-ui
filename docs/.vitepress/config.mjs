import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'StuK UI',
  description:
    'Die gemeinsame, framework-unabhängige Design-Sprache aller StuK-Projekte – reines CSS + Design-Tokens.',
  lang: 'de-DE',
  lastUpdated: true,
  cleanUrls: true,

  head: [
    ['meta', { name: 'color-scheme', content: 'dark light' }],
    ['meta', { name: 'theme-color', content: '#bc2b25' }]
  ],

  themeConfig: {
    siteTitle: 'StuK UI',

    nav: [
      { text: 'Komponenten', link: '/components/buttons' },
      { text: 'Theming', link: '/guide/theming' },
      { text: 'v0.1.0', link: '/' }
    ],

    sidebar: [
      {
        text: 'Komponenten',
        items: [
          { text: 'Buttons', link: '/components/buttons' },
          { text: 'Chips', link: '/components/chips' },
          { text: 'Panel', link: '/components/panel' },
          { text: 'Cards', link: '/components/cards' },
          { text: 'Badges', link: '/components/badges' },
          { text: 'Formulare', link: '/components/forms' },
          { text: 'Galerie & Lightbox', link: '/components/gallery' },
          { text: 'Layout & Navigation', link: '/components/layout' }
        ]
      },
      {
        text: 'Grundlagen',
        items: [{ text: 'Theming & Tokens', link: '/guide/theming' }]
      }
    ],

    search: { provider: 'local' },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/H4r13y/stuk-ui' }
    ],

    footer: {
      message: 'MIT-Lizenz · reines CSS, nutzbar überall',
      copyright: '© 2026 StuK Leipzig'
    },

    outline: { label: 'Auf dieser Seite', level: [2, 3] },
    docFooter: { prev: 'Zurück', next: 'Weiter' },
    darkModeSwitchLabel: 'Darstellung',
    lightModeSwitchTitle: 'Zu hell wechseln',
    darkModeSwitchTitle: 'Zu dunkel wechseln',
    sidebarMenuLabel: 'Menü',
    returnToTopLabel: 'Nach oben'
  }
})
