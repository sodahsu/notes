import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  ssr: true,
  devtools: { enabled: false },
  app: {
    baseURL: '/notes/',
    buildAssetsDir: '/_nuxt-pilot/',
    pageTransition: false,
    layoutTransition: false,
    head: {
      htmlAttrs: { lang: 'zh-Hant-TW' },
      meta: [{ name: 'theme-color', content: '#e4e4e2' }],
      style: [{ innerHTML: 'html{background:#e4e4e2}' }],
      link: [{ rel: 'stylesheet', href: 'https://fontsapi.zeoseven.com/442/main/result.css', referrerpolicy: 'no-referrer', media: 'print', onload: "this.media='all'" }]
    }
  },
  css: ['~/generated/pilot.css'],
  vite: { plugins: [tailwindcss()] },
  experimental: { payloadExtraction: false },
  nitro: {
    prerender: { crawlLinks: false, failOnError: true, routes: ['/learning.html', '/luna-ultracode-guide.html'] }
  }
})
