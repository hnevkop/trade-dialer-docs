import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "Trade Dialer Docs",
  description: "Documentation for Trade Dialer - track global stock market hours, timezones, holidays, and trading overlaps for NYSE, NASDAQ, LSE, and 20+ exchanges worldwide.",

  // Base path for GitHub Pages subdirectory deployment
  base: '/trade-dialer-docs/',

  head: [
    // Fonts are self-hosted in docs/public/fonts (theme/custom.css). Head links are not
    // rewritten for `base`, so they carry it themselves.
    ['link', { rel: 'icon', href: '/trade-dialer-docs/favicon.ico', sizes: '32x32' }],
    ['link', { rel: 'icon', href: '/trade-dialer-docs/favicon.svg', type: 'image/svg+xml' }],
    ['link', { rel: 'apple-touch-icon', href: '/trade-dialer-docs/apple-touch-icon.png' }],
    ['meta', { name: 'theme-color', content: '#17191b' }],

    // SEO Meta Tags
    ['meta', { name: 'keywords', content: 'stock market hours, trading hours, market holidays, NYSE hours, NASDAQ hours, global markets, timezone trading, market overlaps, trade dialer' }],
    ['meta', { name: 'author', content: 'Trade Dialer' }],
    ['meta', { name: 'robots', content: 'index, follow' }],

    // Open Graph (for social sharing)
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Trade Dialer Documentation' }],
    ['meta', { property: 'og:description', content: 'Learn about global stock market hours, timezones, holidays, and trading overlaps. Documentation for Trade Dialer.' }],
    ['meta', { property: 'og:image', content: 'https://hnevkop.github.io/trade-dialer-docs/og-card.png' }],
    ['meta', { property: 'og:site_name', content: 'Trade Dialer Docs' }],

    // Twitter Card
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['meta', { name: 'twitter:title', content: 'Trade Dialer Documentation' }],
    ['meta', { name: 'twitter:description', content: 'Learn about global stock market hours, timezones, holidays, and trading overlaps.' }],
  ],

  // Dark by default, like trade-dialer.com; the switch stays
  appearance: 'dark',

  // Clean URLs (no .html extension)
  cleanUrls: true,

  // Sitemap generation
  sitemap: {
    hostname: 'https://hnevkop.github.io/trade-dialer-docs'
  },

  // Last updated timestamp
  lastUpdated: true,

  themeConfig: {
    logo: { light: '/logo-light.svg', dark: '/logo-dark.svg', alt: '' },
    siteTitle: 'Trade Dialer',

    nav: [
      { text: 'Home', link: '/' },
      { text: 'Guides', link: '/how-it-works' },
      { text: 'AI Assistants', link: '/mcp-server' },
      { text: 'Trade Dialer', link: 'https://www.trade-dialer.com' }
    ],

    sidebar: [
      {
        text: 'Getting Started',
        items: [
          { text: 'Introduction', link: '/' },
          { text: 'How It Works', link: '/how-it-works' },
          { text: 'Data Sources & Fallback', link: '/data-sources' },
          { text: 'Markets Directory', link: '/markets-directory' }
        ]
      },
      {
        text: 'Understanding Markets',
        items: [
          { text: 'Global Timezones', link: '/timezones' },
          { text: 'Market Holidays', link: '/holidays' },
          { text: 'Early Close Days', link: '/early-closes' },
          { text: 'Trading Hours & Overlaps', link: '/market-hours' }
        ]
      },
      {
        text: 'Integrations',
        items: [
          { text: 'AI Assistants (MCP)', link: '/mcp-server' }
        ]
      },
      {
        text: 'About',
        items: [
          { text: 'Project History', link: '/history' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/hnevkop/trade-dialer-docs' }
    ],

    footer: {
      message: 'Trade Dialer - Free Global Stock Market Tracker',
      copyright: 'Market data is provided for informational purposes only.'
    },

    search: {
      provider: 'local'
    },

    // "Edit this page" link
    editLink: {
      pattern: 'https://github.com/hnevkop/trade-dialer-docs/edit/main/docs/:path',
      text: 'Edit this page on GitHub'
    },

    // Last updated text
    lastUpdated: {
      text: 'Last updated'
    }
  }
})
