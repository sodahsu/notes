<script setup>
// 四種工作的小圖；旁邊已有文字，所以對輔助科技隱藏
defineProps({ kind: { type: String, required: true } });
</script>
<template>
  <svg class="block h-6 w-6 md:float-left md:mb-0 md:mr-4 md:h-12 md:w-12" viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="#111" stroke-width="2">
    <template v-if="kind === 'code'"><path d="M4 8h28M4 18h14M4 28h10M4 38h14" /><circle cx="30" cy="28" r="10" /><path d="M37 35l8 8" stroke-width="3" /></template>
    <template v-else-if="kind === 'layout'"><path d="M4 6h40v36H4zM4 18h40M20 18v24" /></template>
    <template v-else-if="kind === 'sort'"><path d="M4 8h10v10H4zM4 30h10v10H4z" fill="#111" /><path d="M22 13h22M22 35h22" /></template>
    <template v-else><path d="M4 4h18v18H4zM26 4h18v18H26zM4 26h18v18H4z" /><path d="M26 26h18v18H26z" fill="#111" /></template>
  </svg>
</template>
