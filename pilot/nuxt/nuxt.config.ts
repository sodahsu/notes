import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import { pilotRoutes } from './route-registry.mjs'

export default defineNuxtConfig({
  ssr: true,
  alias: { '@notes-source': fileURLToPath(new URL('../../src/', import.meta.url)) },
  devtools: { enabled: false },
  app: {
    baseURL: '/notes/',
    buildAssetsDir: '/_nuxt-pilot/',
    pageTransition: false,
    layoutTransition: false,
    head: {
      htmlAttrs: { lang: 'zh-Hant-TW' },
      style: [{ innerHTML: 'html{background:#e4e4e2}' }],
      link: [{ rel: 'icon', href: '/notes/favicon.ico', sizes: '32x32' }, { rel: 'icon', href: '/notes/favicon.svg', type: 'image/svg+xml' }, { rel: 'stylesheet', href: 'https://fontsapi.zeoseven.com/442/main/result.css', referrerpolicy: 'no-referrer', media: 'print', onload: "this.media='all'" }]
    }
  },
  css: ['~/generated/pilot.css'],
  vite: { plugins: [tailwindcss()], resolve: { dedupe: ['vue'] }, server: { fs: { allow: [fileURLToPath(new URL('../../', import.meta.url))] } } },
  experimental: { payloadExtraction: false },
  nitro: {
    prerender: { crawlLinks: false, failOnError: true, routes: pilotRoutes.flatMap(route => route.folder === 'index' ? ['/', '/orca-openspec-designer-guide-with-ui.html'] : [route.path]) }
  }
})
