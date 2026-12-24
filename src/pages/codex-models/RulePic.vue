<script setup>
// 黑底段落的三張小圖
defineProps({ kind: { type: Number, required: true } });
const labels = ['示意圖：三個方塊互不相連，可以分開做。', '示意圖：一個有上限的框，裡面只放得下幾個。', '示意圖：做完看得出對和錯。'];
</script>
<template>
  <svg class="h-auto w-full max-w-80 text-[10.5px] md:text-[14px] lg:text-[10px]" viewBox="0 0 200 104" role="img" :aria-label="labels[kind]" fill="#fff" stroke="#fff" stroke-width="2">
    <path v-if="kind === 0" d="M4 28h48v48H4zM76 28h48v48H76zM148 28h48v48h-48z" fill="none" />
    <template v-else-if="kind === 1">
      <path d="M4 34h192v66H4z" fill="none" />
      <path d="M20 50h36v36H20zM68 50h36v36H68zM116 50h36v36h-36z" stroke="none" />
      <path d="M4 24h192" fill="none" stroke-dasharray="8 6" />
      <text x="100" y="17" text-anchor="middle" stroke="none" font-weight="700">上限</text>
    </template>
    <template v-else>
      <path d="M8 14h80v80H8zM112 14h80v80h-80z" fill="none" />
      <path d="M26 54l16 18 28-36M132 34l40 40M172 34l-40 40" fill="none" stroke-width="3" />
    </template>
  </svg>
</template>
