<script setup>
import Robot from '../../workflow/Robot.vue';
const labels = {
  beat: '示意圖：Worker 送出一段心跳訊息。',
  board: '示意圖：看板分欄放各個 AI 的狀態。',
  phone: '示意圖：電腦上的狀態同步到手機。',
  server: '示意圖：伺服器停了之後重新啟動，監督的是伺服器。',
};
defineProps({ name: { type: String, required: true } });
</script>
<template>
  <svg viewBox="0 0 96 72" role="img" :aria-label="labels[name]" class="glyph" fill="#111">
    <template v-if="name === 'beat'"><Robot :x="20" :y="44" :size=".75" /><path d="M42 42h10l6-22 10 40 7-26 4 8h13" fill="none" stroke="#111" stroke-width="2" /></template>
    <template v-else-if="name === 'board'"><path d="M4 6h88v60H4zM33 6v60M63 6v60" fill="#f4f4f2" stroke="#111" stroke-width="2" /><path d="M10 16h16v12H10zM39 16h16v12H39zM39 34h16v12H39zM69 16h16v12H69z" /></template>
    <template v-else-if="name === 'phone'"><path d="M4 14h50v36H4zM29 50v10M16 60h26" fill="#f4f4f2" stroke="#111" stroke-width="2" /><path d="M70 14h22v46H70z" fill="#f4f4f2" stroke="#111" stroke-width="2" /><path d="M55 32h12M62 26l6 6-6 6" fill="none" stroke="#111" stroke-width="2" /></template>
    <template v-else><path d="M10 8h44v18H10zM10 28h44v18H10zM10 48h44v18H10z" fill="#f4f4f2" stroke="#111" stroke-width="2" /><path d="M18 17h8M18 37h8M18 57h8" stroke="#111" stroke-width="3" /><path d="M66 24a16 16 0 1 1 0 24" fill="none" stroke="#111" stroke-width="3" /><path d="M58 50l12-9 2 15z" /></template>
  </svg>
</template>
