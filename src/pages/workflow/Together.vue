<script setup>
import Robot from './Robot.vue';
// 三種情況各一張圖：方塊缺角的是檔案。viewBox 窄一點，三欄並排時才不會縮小
const file = x => `M${x} 90h32l12 12v42h-44zM${x + 32} 90v12h12`;
</script>
<template>
  <ul class="m-0 grid list-none gap-6 p-0 md:grid-cols-3 md:gap-4">
    <li class="m-0 space-y-2 text-center">
      <svg viewBox="0 0 220 150" width="150" role="img" aria-label="示意圖：兩個機器人各改自己的檔案，可以同時做。" class="mx-auto" style="max-width:100%;height:auto" fill="#111">
        <path d="M60 52V90M160 52V90" stroke="#111" stroke-width="4" />
        <path :d="file(38) + file(138)" fill="#f4f4f2" stroke="#111" stroke-width="3" />
        <Robot :x="60" :y="34" /><Robot :x="160" :y="34" />
      </svg>
      <p class="font-bold">各改各的檔案：同時做</p>
    </li>
    <li class="m-0 space-y-2 text-center">
      <svg viewBox="0 0 220 150" width="150" role="img" aria-label="示意圖：兩個機器人要改同一個檔案，一個在做，另一個排在後面等。" class="mx-auto" style="max-width:100%;height:auto" fill="#111">
        <path d="M70 52V90" stroke="#111" stroke-width="4" />
        <path d="M92 114H146" stroke="#4a4a48" stroke-width="4" stroke-dasharray="6 5" />
        <path :d="file(48)" fill="#f4f4f2" stroke="#111" stroke-width="3" />
        <Robot :x="70" :y="34" /><Robot :x="170" :y="114" />
        <g fill="#4a4a48"><circle cx="156" cy="66" r="4" /><circle cx="170" cy="66" r="4" /><circle cx="184" cy="66" r="4" /></g>
      </svg>
      <p class="font-bold">改到同一個檔案：排先後</p>
    </li>
    <li class="m-0 space-y-2 text-center">
      <svg viewBox="0 0 220 150" width="150" role="img" aria-label="示意圖：一個機器人先做好大家都要用的一塊，合併後兩個機器人才接著做。" class="mx-auto" style="max-width:100%;height:auto" fill="#111">
        <path d="M110 52V66M110 92V100M50 108V100H170V108" fill="none" stroke="#111" stroke-width="4" />
        <rect x="88" y="66" width="44" height="26" fill="#f4f4f2" stroke="#111" stroke-width="3" />
        <Robot :x="110" :y="34" /><Robot :x="50" :y="134" :size="0.8" /><Robot :x="170" :y="134" :size="0.8" />
      </svg>
      <p class="font-bold">大家都要用的：先做、先合併</p>
    </li>
  </ul>
</template>
