<script setup>
// 哪些任務適合交給 Luna 的三張小圖
import Person from '../workflow/Person.vue';
defineProps({ kind: { type: String, required: true } });
const labels = {
  fit: '示意圖：一疊大小相同的小任務，一張一張打勾。',
  split: '示意圖：大任務切成小塊，做完再檢查。',
  keep: '示意圖：系統架構這類工作，由人來決定。',
};
</script>
<template>
  <svg class="mx-auto h-auto w-full max-w-80 text-[16px] md:text-[15px]" viewBox="0 0 300 130" role="img" :aria-label="labels[kind]" fill="#111">
    <template v-if="kind === 'fit'">
      <g v-for="n in 4" :key="n" :transform="`translate(${(n - 1) * 76 + 4} 6)`">
        <rect width="60" height="78" fill="#fff" stroke="#111" stroke-width="2" />
        <path d="M11 18h38M11 34h38M11 50h24" stroke="#4a4a48" stroke-width="2" />
        <path d="M14 104l11 12 22-24" fill="none" stroke="#111" stroke-width="3" />
      </g>
    </template>
    <template v-else-if="kind === 'split'">
      <rect x="4" y="20" width="90" height="90" fill="#fff" stroke="#111" stroke-width="2" />
      <path d="M49 20v90M4 65h90" stroke="#111" stroke-width="2" stroke-dasharray="7 5" />
      <path d="M102 65h20" stroke="#111" stroke-width="2" /><path d="M120 58l10 7-10 7z" />
      <g fill="#fff" stroke="#111" stroke-width="2"><path d="M140 24h36v36h-36zM186 24h36v36h-36zM140 70h36v36h-36zM186 70h36v36h-36z" /></g>
      <circle cx="254" cy="56" r="26" fill="#fff" stroke="#111" stroke-width="3" /><path d="M272 76l22 24" stroke="#111" stroke-width="3" />
      <path d="M241 56l9 10 17-19" fill="none" stroke="#111" stroke-width="3" />
    </template>
    <template v-else>
      <g fill="#fff" stroke="#111" stroke-width="2"><path d="M50 6h72v32H50zM4 82h48v32H4zM62 82h48v32H62zM120 82h48v32h-48z" /></g>
      <path d="M86 38v44M28 82V60h116v22" fill="none" stroke="#111" stroke-width="2" />
      <rect x="190" y="6" width="106" height="120" fill="#ff4a1c" stroke="#111" stroke-width="2" />
      <Person :x="243" :y="56" :size="1.4" color="#111" />
      <text x="243" y="112" text-anchor="middle" font-weight="700">人來決定</text>
    </template>
  </svg>
</template>
