<script setup>
import Robot from '../workflow/Robot.vue';
const helpers = [72, 180, 288];
</script>
<template>
  <svg viewBox="0 0 360 350" role="img" aria-label="示意圖：拆解：Sol High。執行：Luna × UltraCode，幾個 Luna 同時做不同的小任務，不改同一份檔案。審查：Sol High，檢查成果並決定過不過" class="text-[16.2px] md:text-[13px]" fill="#111">
    <Robot :x="72" :y="50" :size="1.5" />
    <text x="122" y="38" font-weight="700">拆解</text><text x="122" y="62">Sol High</text>
    <path d="M72 77V100M72 130V100H288V130M180 100V130" fill="none" stroke="#111" stroke-width="2" />
    <template v-for="x in helpers" :key="x">
      <Robot :x="x" :y="145" :size="0.65" />
      <g text-anchor="middle"><text :x="x" y="180" font-weight="700">Luna</text><text :x="x" y="204">小任務</text></g>
    </template>
    <path d="M72 214v18h216v-18M180 214v18M72 232v18" fill="none" stroke="#111" stroke-width="2" />
    <path d="M67 248h10l-5 7z" />
    <Robot :x="72" :y="312" :size="1.5" />
    <text x="122" y="306" font-weight="700">審查：過不過</text><text x="122" y="330">Sol High</text>
  </svg>
</template>
