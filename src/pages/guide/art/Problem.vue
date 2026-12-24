<script setup>
import Robot from '../../workflow/Robot.vue';
import Folder from './Folder.vue';
// 六個狀況各一張小圖，順序同 problems.json。放在按鈕裡，名稱由按鈕文字提供
defineProps({ index: { type: Number, required: true } });
</script>
<template>
  <svg viewBox="0 0 120 80" aria-hidden="true" fill="#111">
    <!-- 沒額度換人接手：同一個資料夾，前一個停了、下一個接 -->
    <template v-if="index === 0">
      <Robot :x="20" :y="48" /><path d="M10 6h20v12H10zM30 9h4v6h-4z" fill="none" stroke="#111" stroke-width="3" />
      <path d="M50 46h20M64 38l8 8-8 8" fill="none" stroke="#111" stroke-width="5" />
      <Robot :x="96" :y="48" />
    </template>
    <!-- 兩個 AI 改同一份檔案 -->
    <template v-else-if="index === 1">
      <path d="M46 8h28l8 8v46H46z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
      <path d="M52 24l24 26M76 24L52 50" stroke="#111" stroke-width="6" />
      <Robot :x="18" :y="52" :size=".7" /><Robot :x="102" :y="52" :size=".7" />
      <path d="M26 36l16-6M94 36l-16-6" stroke="#111" stroke-width="4" />
    </template>
    <!-- 改到範圍外 -->
    <template v-else-if="index === 2">
      <path d="M6 10h66v60H6z" fill="none" stroke="#111" stroke-width="3" stroke-dasharray="7 5" />
      <path d="M18 26h40M18 40h40M18 54h24" stroke="#111" stroke-width="5" />
      <path d="M84 24h30v32H84z" fill="#f4f4f2" stroke="#111" stroke-width="3" /><path d="M91 33l16 14M107 33L91 47" stroke="#111" stroke-width="5" />
    </template>
    <!-- 找不到按鈕：直接點它 -->
    <template v-else-if="index === 3">
      <path d="M8 8h104v64H8zM8 22h104" fill="#f4f4f2" stroke="#111" stroke-width="3" />
      <path d="M26 36h48v20H26z" fill="none" stroke="#111" stroke-width="3" stroke-dasharray="6 4" />
      <path d="M64 46l30 14-12 2 7 13-9 4-6-13-10 8z" />
    </template>
    <!-- 忘記做到哪：接手紙條 -->
    <template v-else-if="index === 4">
      <path d="M32 6h56v68H32z" fill="#f4f4f2" stroke="#111" stroke-width="4" />
      <path d="M42 22l5 5 8-9M42 42l5 5 8-9M43 60h9v9h-9z" fill="none" stroke="#111" stroke-width="4" />
      <path d="M62 24h18M62 44h18M62 64h12" stroke="#111" stroke-width="5" />
    </template>
    <!-- 沒回話：不知道是慢還是停了 -->
    <template v-else>
      <Robot :x="32" :y="50" :size="1.1" />
      <path d="M64 12h50v40H86L72 64V52h-8z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
      <path d="M74 29h7v7h-7zM86 29h7v7h-7zM98 29h7v7h-7z" />
    </template>
  </svg>
</template>
