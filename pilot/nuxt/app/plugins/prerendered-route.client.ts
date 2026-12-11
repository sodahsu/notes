// Nuxt 4.5+ defers route restoration when the prerendered payload path differs
// from the actual URL (nuxt/nuxt#35355, #36429). These static lessons render
// independently of query/hash, so hydrate against the actual same-page URL.
// Run after payload revival (-30) and before the router (-20).
// Remove after an upstream fix is verified by the navigation regression tests.
export default defineNuxtPlugin({
  name: 'notes-prerendered-route',
  order: -25,
  setup(nuxtApp) {
    const payload = nuxtApp.payload
    if (!nuxtApp.isHydrating || !payload.prerenderedAt || !payload.path) return
    const { pathname, search, hash } = window.location
    const base = useRuntimeConfig().app.baseURL.replace(/\/$/, '')
    if (!pathname.startsWith(base + '/')) return
    const displayedPath = pathname.slice(base.length)
    if (!['/learning.html', '/luna-ultracode-guide.html'].includes(displayedPath)) return
    if (payload.path !== displayedPath || !(search || hash)) return
    payload.path = displayedPath + search + hash
  }
})
