<script setup lang="ts">
import metadata from '../generated/metadata.json'
import lunaFooter from '@notes-source/pages/luna-ultracode/footer.html?raw'
import { topicLinks as links } from '@notes-source/navigation.js'
import { pilotRoutes } from '../../route-registry.mjs'
const route = useRoute()
const entry = computed(() => pilotRoutes.find(item => item.path === route.path))
const luna = computed(() => route.path === '/luna-ultracode-guide.html')
const codex = computed(() => route.path === '/codex-models.html')
const topic = computed(() => entry.value?.topic ?? 'hub')
const ready = ref(false)
onNuxtReady(() => { ready.value = true })
const meta = computed(() => metadata[route.path as keyof typeof metadata])
useHead(() => ({
  htmlAttrs: { 'data-page': entry.value?.filename ?? 'learning.html' },
  title: meta.value?.title ?? 'Nuxt pilot',
  meta: meta.value ? [
    { name: 'theme-color', content: meta.value.themeColor },
    { name: 'description', content: meta.value.description },
    { property: 'og:title', content: meta.value.ogTitle },
    { property: 'og:description', content: meta.value.ogDescription },
    { property: 'og:url', content: meta.value.ogUrl },
    { property: 'og:type', content: 'website' }
  ] : [{ name: 'robots', content: 'noindex' }],
  link: meta.value ? [{ rel: 'canonical', href: meta.value.canonical }] : []
}))
</script>
<template>
  <nav :class="codex ? 'site-nav' : 'lab-nav'" aria-label="全站導覽" :data-pilot-ready="ready ? 'true' : undefined">
    <template v-if="codex"><PilotLink v-for="[id,label,href] in links" :key="id" :href="href" :aria-current="id===topic?'page':undefined">{{ label }}</PilotLink></template>
    <template v-else><PilotLink wordmark class="lab-wordmark" href="learning.html">learn.</PilotLink>
    <div><PilotLink v-for="[id,label,href] in links" :key="id" :href="href" :aria-current="id===topic?'page':undefined">{{ label }}</PilotLink></div></template>
  </nav>
  <slot />
  <footer :class="codex ? 'shell' : 'lab-footer'">
    <template v-if="codex"><span>AI Learning Hub · Codex 模型與推理比較</span><PilotLink href="learning.html">返回學習中心</PilotLink></template>
    <template v-else><strong>learn.</strong><div>
    <template v-if="luna"><div v-html="lunaFooter"></div><PilotLink href="learning.html">返回學習中心</PilotLink></template>
    <template v-else><span>AI Learning Hub · 繁體中文實務學習</span><PilotLink href="guide.html">Orca 完整手冊</PilotLink><a href="https://github.com/sodahsu/notes">專案與維護資訊 ↗</a></template>
    </div></template>
  </footer>
</template>
