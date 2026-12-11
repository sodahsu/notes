<script setup lang="ts">
import metadata from '../generated/metadata.json'
import lunaFooter from '../generated/pages/luna-ultracode/footer.html?raw'
import SiteFooter from '../generated/components/SiteFooter.vue'
const route = useRoute()
const luna = computed(() => route.path === '/luna-ultracode-guide.html')
const topic = computed(() => luna.value ? 'luna' : 'hub')
const links = [['hub','學習中心','learning.html'],['claude','Claude','claude-guide.html'],['orca','Orca','index.html'],['codex','Codex','codex-models.html'],['luna','Luna','luna-ultracode-guide.html']]
const ready = ref(false)
onNuxtReady(() => { ready.value = true })
const meta = computed(() => metadata[route.path as keyof typeof metadata])
useHead(() => ({
  htmlAttrs: { 'data-page': luna.value ? 'luna-ultracode-guide.html' : 'learning.html' },
  title: meta.value?.title ?? 'Nuxt pilot',
  meta: meta.value ? [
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
  <nav class="lab-nav" aria-label="全站導覽" :data-pilot-ready="ready ? 'true' : undefined">
    <PilotLink wordmark class="lab-wordmark" href="learning.html">learn.</PilotLink>
    <div><PilotLink v-for="[id,label,href] in links" :key="id" :href="href" :aria-current="id===topic?'page':undefined">{{ label }}</PilotLink></div>
  </nav>
  <slot />
  <SiteFooter>
    <template v-if="luna"><div v-html="lunaFooter"></div><PilotLink href="learning.html">返回學習中心</PilotLink></template>
    <template v-else><span>AI Learning Hub · 繁體中文實務學習</span><PilotLink href="guide.html">Orca 完整手冊</PilotLink><a href="https://github.com/sodahsu/notes">專案與維護資訊 ↗</a></template>
  </SiteFooter>
</template>
