<script setup>
// 交付接力的五站，一站一張小圖
const labels = {
  request: '示意圖：一張需求單。', flow: '示意圖：流程方塊相連。', build: '示意圖：一個做好的畫面。',
  check: '示意圖：盾牌打勾。', launch: '示意圖：成品送上線。',
};
defineProps({ name: { type: String, required: true } });
</script>
<template>
  <svg viewBox="0 0 96 72" role="img" :aria-label="labels[name]" class="glyph" fill="#111">
    <template v-if="name === 'request'"><path d="M24 4h48v64H24z" fill="#f4f4f2" stroke="#111" stroke-width="3" /><path d="M34 20h28M34 34h28M34 48h16" stroke="#111" stroke-width="4" /></template>
    <template v-else-if="name === 'flow'"><path d="M6 8h30v18H6zM60 8h30v18H60zM33 46h30v18H33z" fill="#f4f4f2" stroke="#111" stroke-width="3" /><path d="M36 17h24M75 26v12H48v8" fill="none" stroke="#111" stroke-width="4" /></template>
    <template v-else-if="name === 'build'"><path d="M8 8h80v56H8zM8 20h80" fill="#f4f4f2" stroke="#111" stroke-width="3" /><path d="M18 30h24v22H18z" /><path d="M50 34h28M50 48h20" stroke="#111" stroke-width="4" /></template>
    <template v-else-if="name === 'check'"><path d="M48 4l30 10v20c0 18-14 28-30 34-16-6-30-16-30-34V14z" fill="#f4f4f2" stroke="#111" stroke-width="4" /><path d="M33 34l11 11 20-21" fill="none" stroke="#111" stroke-width="7" /></template>
    <template v-else><path d="M16 46v18h64V46" fill="none" stroke="#111" stroke-width="5" /><path d="M48 50V12M32 26L48 10l16 16" fill="none" stroke="#111" stroke-width="7" /></template>
  </svg>
</template>
