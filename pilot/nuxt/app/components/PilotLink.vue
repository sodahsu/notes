<script setup lang="ts">
import { pilotRoutes } from '../../route-registry.mjs'
defineOptions({ inheritAttrs: false })
const props = defineProps<{href?: string; wordmark?: boolean}>()
const pilotPaths = new Set(pilotRoutes.map(route => route.path))
const to = computed(() => {
  const href = props.href || ''
  if (!href || href.startsWith('#') || href.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(href)) return null
  const url = new URL(href, 'https://pilot.invalid/notes/')
  if (!url.pathname.startsWith('/notes/')) return null
  const path = url.pathname.slice('/notes'.length)
  return pilotPaths.has(path) ? path + url.search + url.hash : null
})
</script>
<template>
  <NuxtLink v-if="to && wordmark" :to="to" custom v-slot="{ href: resolvedHref, navigate }"><a :href="resolvedHref" v-bind="$attrs" @click="navigate"><slot /></a></NuxtLink>
  <NuxtLink v-else-if="to" :to="to" v-bind="$attrs"><slot /></NuxtLink>
  <a v-else :href="href" v-bind="$attrs"><slot /></a>
</template>
