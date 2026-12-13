// Nuxt 4.6.3 router source: createCurrentLocation() appends window.location.hash
// unconditionally, while hasDeferredRoute depends on payload.path being present.
// For these query-independent prerendered pages, use the actual URL during initial
// routing, without feeding an already decorated path into createCurrentLocation.
// Keep this workaround version-scoped; remove once upstream regression passes.
import { routeFor } from '../../route-registry.mjs'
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
    const entry = routeFor(displayedPath)
    if (!entry || routeFor(payload.path)?.path !== entry.path) return
    if (payload.path === displayedPath && !(search || hash)) return

    // Bypass only initial deferred route restoration. Router reads the real URL.
    const renderedPath = payload.path
    delete payload.path
    // Router's setup and app:created hook have finished before app:beforeMount.
    // Restore the original payload metadata, not the decorated browser URL.
    nuxtApp.hook('app:beforeMount', () => {
      if (payload.path === undefined) payload.path = renderedPath
    })
  }
})
