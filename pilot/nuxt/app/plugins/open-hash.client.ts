import { nextTick } from 'vue'
export default defineNuxtPlugin(nuxtApp => {
  const router = useRouter()
  const open = async () => {
    await nextTick()
    let target: HTMLElement | null = null
    try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))) } catch { return }
    let opened = false
    for (let detail = target?.closest('details'); detail; detail = detail.parentElement?.closest('details')) {
      opened ||= !detail.open
      detail.open = true
    }
    if (opened) target?.scrollIntoView()
  }
  // Following the current hash again may not route anywhere, so reopen on the click itself.
  document.addEventListener('click', event => {
    const link = (event.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
    if (link?.hash && link.href === location.href) setTimeout(open)
  })
  nuxtApp.hook('page:finish', open)
  router.afterEach(() => { void open() })
  window.addEventListener('hashchange', open)
})
