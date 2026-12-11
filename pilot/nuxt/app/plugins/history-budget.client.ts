import { createHistoryBudget } from '../../history-budget.mjs'

export default defineNuxtPlugin(() => {
  const router = useRouter()
  const reserve = createHistoryBudget()
  // Guard only cross-URL transitions. Keep the visible page in place while
  // waiting in an exceptional burst; never use location.reload as throttling.
  router.beforeEach((to, from) => to.fullPath === from.fullPath ? true : reserve())
})
