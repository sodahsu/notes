<script setup>
// 「待確認」一律用橘底：橘色代表要由人決定（HUB-31）
defineProps({ text: { type: String, required: true } });
</script>
<template><template v-for="(part, i) in text.split('待確認')" :key="i"><mark v-if="i" class="bg-accent px-1 whitespace-nowrap text-ink">待確認</mark>{{ part }}</template></template>
