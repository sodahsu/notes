import { onMounted } from 'vue'
import { routeFor } from '../../route-registry.mjs'

// The URL can change before Nuxt's suspended page commits. Keep the shell and
// route-scoped CSS bound to the actual mounted page, not an async head flush.
export function useRenderedLesson(filename: string) {
  const router = useRouter()
  const rendered = useState<string>('notes-rendered-lesson', () => filename)
  onMounted(() => {
    if (routeFor(router.currentRoute.value.path)?.filename !== filename) return
    document.documentElement.dataset.page = filename
    rendered.value = filename
  })
}
