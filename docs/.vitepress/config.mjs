import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'StuK UI',
  description:
    'Die gemeinsame, framework-unabhängige Design-Sprache aller StuK-Projekte – reines CSS + Design-Tokens.',
  lang: 'de-DE',
  lastUpdated: true,
  cleanUrls: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'color-scheme', content: 'dark light' }],
    ['meta', { name: 'theme-color', content: '#bc2b25' }]
  ],

  themeConfig: {
    siteTitle: 'StuK UI',
    logo: '/favicon.svg',

    nav: [
      { text: 'Komponenten', link: '/components/buttons' },
      { text: 'Richtlinien', link: '/guide/guidelines' },
      { text: 'Theming', link: '/guide/theming' },
      { text: 'v0.2.0', link: '/' }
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
          { text: 'Tabellen', link: '/components/tables' },
          { text: 'Alerts', link: '/components/alerts' },
          { text: 'Modal & Dialog', link: '/components/modal' },
          { text: 'Galerie & Lightbox', link: '/components/gallery' },
          { text: 'Carousel', link: '/components/carousel' },
          { text: 'Layout & Navigation', link: '/components/layout' }
        ]
      },
      {
        text: 'Grundlagen',
        items: [
          { text: 'Design-Richtlinien', link: '/guide/guidelines' },
          { text: 'Theming & Tokens', link: '/guide/theming' }
        ]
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
