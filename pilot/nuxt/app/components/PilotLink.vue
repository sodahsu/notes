<script setup lang="ts">
import { routeFor } from '../../route-registry.mjs'
defineOptions({ inheritAttrs: false })
const props = defineProps<{href?: string; wordmark?: boolean}>()
const to = computed(() => {
  const href = props.href || ''
  if (!href || href.startsWith('#') || href.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(href)) return null
  const url = new URL(href, 'https://pilot.invalid/notes/')
  if (!url.pathname.startsWith('/notes/')) return null
  const path = url.pathname.slice('/notes'.length)
  return routeFor(path) ? path + url.search + url.hash : null
})
</script>
<template>
  <NuxtLink v-if="to && wordmark" :to="to" custom v-slot="{ href: resolvedHref, navigate, prefetch, shouldPrefetch }"><a :href="resolvedHref" v-bind="$attrs" @pointerenter="shouldPrefetch && prefetch()" @focus="shouldPrefetch && prefetch()" @touchstart.passive="shouldPrefetch && prefetch()" @click="navigate"><slot /></a></NuxtLink>
  <NuxtLink v-else-if="to" :to="to" v-bind="$attrs"><slot /></NuxtLink>
  <a v-else :href="href" v-bind="$attrs"><slot /></a>
</template>
