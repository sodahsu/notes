<script setup>
// 原生 details：無 JavaScript 可開合，深層連結由 client.js 展開。
defineProps({ title: String });
</script>

<template>
  <details class="group border-y border-line-soft">
    <summary class="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-2 font-semibold after:grid after:size-8 after:shrink-0 after:place-items-center after:bg-ink after:text-xl/none after:text-white after:content-['+'] group-open:after:content-['−'] [&::-webkit-details-marker]:hidden">{{ title }}</summary>
    <div class="space-y-4 pt-4 pb-4 text-body"><slot /></div>
  </details>
</template>
