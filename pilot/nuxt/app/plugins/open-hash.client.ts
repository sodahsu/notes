import { nextTick } from 'vue'
export default defineNuxtPlugin(nuxtApp => {
  const router = useRouter()
  const open = async () => {
    await nextTick()
    let target: HTMLElement | null = null
    try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))) } catch { return }
    for (let detail = target?.closest('details'); detail; detail = detail.parentElement?.closest('details')) detail.open = true
  }
  nuxtApp.hook('page:finish', open)
  router.afterEach(() => { void open() })
  window.addEventListener('hashchange', open)
})
