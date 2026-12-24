<script setup>
import Robot from '../../workflow/Robot.vue';
const parts = ['要做什麼', '參考資料', '限制', '輸出格式'];
</script>
<template>
  <svg viewBox="0 0 320 152" role="img" aria-label="示意圖：提示詞講清楚四件事：要做什麼、參考資料、限制、輸出格式。Claude 依這四件事交出一份草稿。" font-size="15" fill="#111" text-anchor="middle">
    <g v-for="(part, i) in parts" :key="part">
      <path :d="`M2 ${2 + i * 38}h112v34h-112z`" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <text x="58" :y="25 + i * 38">{{ part }}</text>
      <path :d="`M116 ${19 + i * 38}L148 76`" stroke="#111" stroke-width="2" />
    </g>
    <Robot :x="174" :y="80" />
    <path d="M202 76h24m-9-9l9 9-9 9" fill="none" stroke="#111" stroke-width="3" />
    <path d="M234 22h84v108h-84z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
    <path d="M246 42h60M246 58h60M246 74h40" stroke="#4a4a48" stroke-width="3" />
    <text x="276" y="114" font-weight="700">一份草稿</text>
  </svg>
</template>
