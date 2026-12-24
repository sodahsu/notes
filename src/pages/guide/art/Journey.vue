<script setup>
import Robot from '../../workflow/Robot.vue';
import Person from '../../workflow/Person.vue';
import Folder from './Folder.vue';
const labels = {
  spec: '示意圖：一堆討論整理成一份規格，再由你核准。',
  screen: '示意圖：畫面上不順的地方圈起來，改好後打勾。',
  team: '示意圖：三個功能分開做，做完附上測試結果。',
};
defineProps({ name: { type: String, required: true } });
</script>
<template>
  <svg viewBox="0 0 160 104" role="img" :aria-label="labels[name]" class="art" fill="#111">
    <template v-if="name === 'spec'">
      <path d="M4 8h38v24H20l-8 9v-9H4zM16 48h38v24h-8v9l-8-9H16z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <path d="M58 44h16M68 36l8 8-8 8" fill="none" stroke="#111" stroke-width="3" />
      <path d="M82 6h42l12 12v72H82z" fill="#f4f4f2" stroke="#111" stroke-width="2" /><path d="M92 28h32M92 44h32M92 60h20" stroke="#111" stroke-width="3" />
      <Person :x="140" :y="78" :size="1.1" />
    </template>
    <template v-else-if="name === 'screen'">
      <path d="M4 14h62v72H4zM4 28h62" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <path d="M12 40h34M16 58h42v16" stroke="#4a4a48" stroke-width="3" fill="none" /><path d="M10 49h52v34H10z" fill="none" stroke="#111" stroke-width="2" stroke-dasharray="6 4" />
      <path d="M72 50h16M82 42l8 8-8 8" fill="none" stroke="#111" stroke-width="3" />
      <path d="M94 14h62v72H94zM94 28h62" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <path d="M102 40h34M102 54h46" stroke="#4a4a48" stroke-width="3" /><path d="M106 70l10 9 22-18" fill="none" stroke="#111" stroke-width="3" />
    </template>
    <template v-else>
      <template v-for="y in [3, 37, 71]" :key="y"><Folder :x="6" :y="y" :width="44" :height="30" /><Robot :x="28" :y="y + 20" :size=".45" /></template>
      <path d="M56 52h24M72 44l8 8-8 8" fill="none" stroke="#111" stroke-width="3" />
      <path d="M90 16h64v72H90z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <path d="M100 30l5 5 9-10M100 50l5 5 9-10M100 70l5 5 9-10" fill="none" stroke="#111" stroke-width="2" /><path d="M122 32h22M122 52h22M122 72h22" stroke="#111" stroke-width="3" />
    </template>
  </svg>
</template>
