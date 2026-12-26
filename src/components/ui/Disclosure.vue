<script setup>
// 原生 details：無 JavaScript 可開合，深層連結由 client.js 展開。
// dark 給黑底段落用；summary 插槽給需要標題加一句說明的入口。
defineProps({ title: String, dark: Boolean });
</script>

<template>
  <details :class="['group border-t', dark ? 'border-ink-2' : 'border-line-soft']">
    <summary :class="['ui-fold', dark && 'ui-fold-dark']"><slot name="summary">{{ title }}</slot></summary>
    <div class="space-y-4 pt-4 pb-4 text-body"><slot /></div>
  </details>
</template>
