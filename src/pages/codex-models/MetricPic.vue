<script setup>
// 四個指標的小圖
defineProps({ kind: { type: Number, required: true } });
const labels = ['示意圖：第一次就打勾。', '示意圖：改了又改的循環箭頭。', '示意圖：從開始到結束的時鐘。', '示意圖：幾個 AI 的用量加在一起。'];
</script>
<template>
  <svg class="h-auto w-full max-w-44" viewBox="0 0 140 90" role="img" :aria-label="labels[kind]" fill="none" stroke="#111" stroke-width="5">
    <template v-if="kind === 0"><path d="M6 45h40" /><path d="M42 36l14 9-14 9z" fill="#111" stroke="none" /><path d="M70 10h64v70H70z" fill="#f4f4f2" /><path d="M84 46l13 14 24-30" stroke-width="8" /></template>
    <template v-else-if="kind === 1"><path d="M96 24A34 34 0 1 0 104 50" stroke-width="8" /><path d="M84 8l30 12-22 20z" fill="#111" stroke="none" /></template>
    <template v-else-if="kind === 2"><circle cx="70" cy="38" r="30" fill="#f4f4f2" /><path d="M70 18v20l16 10" /><path d="M8 82h124M8 72v18M132 72v18" /></template>
    <template v-else><path d="M14 58h28v26H14zM56 36h28v48H56zM98 8h28v76H98z" fill="#111" stroke="none" /><path d="M4 86h132" /></template>
  </svg>
</template>
