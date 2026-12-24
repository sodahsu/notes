<script setup>
import Robot from '../../workflow/Robot.vue';
import Person from '../../workflow/Person.vue';
// 手機情境的三張圖：模擬寬度、模擬器點按、在外面看進度
const labels = {
  width: '示意圖：把瀏覽器畫面縮成手機寬度。',
  emulator: '示意圖：在手機模擬器上用手指點按，下方跳出鍵盤。',
  remote: '示意圖：你在外面用手機看 AI 的進度。',
};
defineProps({ name: { type: String, required: true } });
</script>
<template>
  <svg viewBox="0 0 120 96" role="img" :aria-label="labels[name]" class="art" fill="#111">
    <template v-if="name === 'width'">
      <path d="M3 14h78v68H3zM3 28h78" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <path d="M13 40h50M13 52h56M13 64h36" stroke="#4a4a48" stroke-width="2" />
      <path d="M78 4h39v88H78z" fill="#fff" stroke="#111" stroke-width="3" />
      <path d="M86 24h23M86 36h23M86 48h16M92 82h11" stroke="#111" stroke-width="2" />
      <path d="M52 76h18M62 68l9 8-9 8" fill="none" stroke="#111" stroke-width="3" />
    </template>
    <template v-else-if="name === 'emulator'">
      <path d="M34 2h52v92H34z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <path d="M42 16h36M42 28h26" stroke="#4a4a48" stroke-width="2" /><path d="M46 38h28v12H46z" />
      <g fill="#fff" stroke="#111" stroke-width="1.5"><template v-for="y in [62, 74, 86]" :key="y"><path v-for="x in [39, 49, 59, 69, 79]" :key="x" :d="`M${x - 1} ${y - 4}h7v7h-7z`" /></template></g>
      <path d="M62 44a5 5 0 0 1 10 0v14l16 5c5 2 6 6 5 11l-3 12H72L58 68c-3-5 2-9 6-6l-2 2z" fill="#fff" stroke="#111" stroke-width="2" />
    </template>
    <template v-else>
      <Person :x="22" :y="56" :size="1.2" />
      <path d="M58 8h56v82H58z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
      <Robot :x="73" :y="34" :size=".45" /><Robot :x="73" :y="66" :size=".45" />
      <path d="M88 34h18M88 66h10" stroke="#111" stroke-width="3" />
      <path d="M41 50h12" stroke="#111" stroke-width="2" stroke-dasharray="4 3" />
    </template>
  </svg>
</template>
