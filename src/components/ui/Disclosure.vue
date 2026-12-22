<script setup>
// 原生 details：無 JavaScript 可開合，深層連結由 client.js 展開。
// dark 給黑底段落用；summary 插槽給需要標題加一句說明的入口。
defineProps({ title: String, dark: Boolean });
</script>

<template>
  <details :class="['group border-y', dark ? 'border-ink-2' : 'border-line-soft']">
    <summary class="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-2 font-semibold after:grid after:size-8 after:shrink-0 after:place-items-center after:text-xl/none after:content-['+'] group-open:after:content-['−'] [&::-webkit-details-marker]:hidden" :class="dark ? 'after:bg-white after:text-ink' : 'after:bg-ink after:text-white'"><slot name="summary">{{ title }}</slot></summary>
    <div class="space-y-4 pt-4 pb-4 text-body"><slot /></div>
  </details>
</template>
