<script setup>
import Robot from '../workflow/Robot.vue';
import Person from '../workflow/Person.vue';
const helpers = [{ x: 4, file: '檔案甲' }, { x: 128, file: '檔案乙' }, { x: 252, file: '檔案丙' }];
</script>
<template>
  <svg viewBox="0 0 360 312" role="img" aria-label="示意圖：一個 AI 用 GPT-6.2 Sol、Medium 分派工作，另外派出幾個獨立的 AI，各自改不同的檔案，高風險的變更由人檢查。" class="text-[16.2px] md:text-[13px]" fill="#111">
    <Robot :x="84" :y="38" />
    <text x="122" y="28" font-weight="700">分派工作</text><text x="122" y="52">Sol · Medium</text>
    <path d="M84 56V76M56 92V76H304V92M180 76V92" fill="none" stroke="#111" stroke-width="2" />
    <template v-for="helper in helpers" :key="helper.file">
      <rect :x="helper.x" y="94" width="104" height="110" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <Robot :x="helper.x + 52" :y="140" />
      <text :x="helper.x + 52" y="190" text-anchor="middle">{{ helper.file }}</text>
    </template>
    <path d="M56 204v18h248v-18M180 204v32" fill="none" stroke="#111" stroke-width="2" />
    <path d="M175 234h10l-5 7z" />
    <rect x="52" y="246" width="256" height="62" fill="#ff4a1c" stroke="#111" stroke-width="2" />
    <Person :x="90" :y="278" color="#111" />
    <text x="124" y="283" font-weight="700">高風險由人檢查</text>
  </svg>
</template>
