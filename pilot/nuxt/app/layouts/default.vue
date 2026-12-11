<script setup lang="ts">
import metadata from '../generated/metadata.json'
import lunaFooter from '@notes-source/pages/luna-ultracode/footer.html?raw'
import { topicLinks as links } from '@notes-source/navigation.js'
import { routeFor } from '../../route-registry.mjs'
const route = useRoute()
const entry = computed(() => routeFor(route.path))
// The HTML attribute scopes route-specific CSS. Unhead updates asynchronously;
// on WebKit the new page can paint for one frame with the old data-page value.
// Keep SSR useHead below, but commit the client CSS key in the same Vue flush
// as the layout/content change, instead of waiting for Unhead's DOM queue.
watch(() => entry.value?.filename, filename => {
  if (import.meta.client && filename) document.documentElement.dataset.page = filename
}, { flush: 'sync' })
const folder = computed(() => entry.value?.folder)
const wrapperClass = computed(() => ({ index:'index-page', guide:'guide-page', 'claude-guide':'claude-page' }[folder.value || ''] || undefined))
const luna = computed(() => route.path === '/luna-ultracode-guide.html')
const codex = computed(() => route.path === '/codex-models.html')
const topic = computed(() => entry.value?.topic ?? 'hub')
const ready = ref(false)
onNuxtReady(() => { ready.value = true })
const meta = computed(() => metadata[entry.value?.path as keyof typeof metadata])
useHead(() => ({
  htmlAttrs: { 'data-page': entry.value?.filename ?? 'learning.html' },
  title: meta.value?.title ?? 'Nuxt pilot',
  meta: meta.value ? [
    ...(meta.value.themeColor ? [{ name: 'theme-color', content: meta.value.themeColor }] : []),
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
  <div :id="folder==='index'?'top':undefined" :class="wrapperClass">
  <a v-if="folder==='claude-guide'" class="skip" href="#main">跳至主要內容</a>
  <nav :class="codex ? 'site-nav' : folder==='guide' ? 'lab-nav site-nav' : 'lab-nav'" aria-label="全站導覽" :data-pilot-ready="ready ? 'true' : undefined">
    <template v-if="codex"><PilotLink wordmark v-for="[id,label,href] in links" :key="id" :href="href" :aria-current="id===topic?'page':undefined">{{ label }}</PilotLink></template>
    <template v-else><PilotLink wordmark class="lab-wordmark" href="learning.html">learn.</PilotLink>
    <div><PilotLink wordmark v-for="[id,label,href] in links" :key="id" :href="href" :aria-current="id===topic?'page':undefined">{{ label }}</PilotLink></div></template>
  </nav>
  <slot />
  <footer :class="codex ? 'shell' : 'lab-footer'">
    <template v-if="codex"><span>AI Learning Hub · Codex 模型與推理比較</span><PilotLink href="learning.html">返回學習中心</PilotLink></template>
    <template v-else><strong>learn.</strong><div>
    <template v-if="folder==='index'"><span>Orca 是 AI coding-agent 的工作環境；本頁為虛構情境示範，無執行、無登入、無資料傳送。</span><a href="https://www.onorca.dev/" target="_blank" rel="noopener noreferrer">Orca 官方網站 ↗</a></template>
    <template v-else-if="folder==='guide'"></template>
    <template v-else-if="folder==='claude-guide'"><div><strong>Claude App · 行政、財務、人資 AI 工作實務</strong><br />v3.0 引導式自學版｜2026.12｜以 Claude 官方說明及實際介面為準</div><div><a href="https://academy.claude.com/zh-TW/tutorials/navigating-the-claude-desktop-app" rel="noopener noreferrer" target="_blank">官方操作教學 ↗</a> · <a href="#ch16">來源與速查</a> · <a href="#top">回到頂端 ↑</a><br />本頁不連接 Claude 或收集工作資料；線上字體使用 CDN，離線時使用備援字體。</div></template>
    <template v-else-if="luna"><div v-html="lunaFooter"></div><PilotLink href="learning.html">返回學習中心</PilotLink></template>
    <template v-else><span>AI Learning Hub · 繁體中文實務學習</span><PilotLink href="guide.html">Orca 完整手冊</PilotLink><a href="https://github.com/sodahsu/notes">專案與維護資訊 ↗</a></template>
    </div></template>
  </footer>
  </div>
</template>
