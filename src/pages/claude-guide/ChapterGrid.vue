<script setup>
// 章節內的排版。放在這一層是因為 Tailwind 掃不到 chapters/ 裡的 class
defineProps({ kind: { type: String, required: true }, tag: { type: String, default: 'div' } });
const layout = {
  picFirst: 'md:grid md:grid-cols-[22.5rem_minmax(0,1fr)] md:items-center md:gap-6',
  picLast: 'md:grid md:grid-cols-[minmax(0,1fr)_22.5rem] md:items-center md:gap-6',
  pair: 'md:grid md:grid-cols-2 md:items-start md:gap-x-4',
  scenes: 'lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-6',
  steps: 'pl-0',
  checks: 'list-disc pl-6 lg:grid lg:grid-cols-2 lg:gap-x-10',
  links: 'small grid grid-cols-2 gap-x-4',
};
</script>
<template>
  <component :is="tag" :class="layout[kind]"><slot /></component>
</template>
