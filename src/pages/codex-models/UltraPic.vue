<script setup>
import Robot from '../workflow/Robot.vue';
const clones = [{ x: 72, name: '查甲' }, { x: 180, name: '查乙' }, { x: 288, name: '查丙' }];
</script>
<template>
  <svg viewBox="0 0 360 318" role="img" aria-label="示意圖：Ultra 是一個 Codex 自己分身。同一個框裡，它分成幾個分身各查一部分，最後整合結果。用量可能極高。" class="text-[16.2px] md:text-[13px]" fill="#111">
    <text x="2" y="18" font-weight="700">一個 Codex 自己分身</text>
    <rect x="3" y="28" width="354" height="254" fill="#f4f4f2" stroke="#111" stroke-width="3" />
    <Robot :x="180" :y="84" :size="1.3" />
    <path d="M180 107V126M72 150V126H288V150M180 126V150" fill="none" stroke="#111" stroke-width="2" stroke-dasharray="7 5" />
    <template v-for="clone in clones" :key="clone.name">
      <Robot :x="clone.x" :y="170" :size="0.75" />
      <text :x="clone.x" y="204" text-anchor="middle">{{ clone.name }}</text>
    </template>
    <path d="M72 214v12h216v-12M180 214v24" fill="none" stroke="#111" stroke-width="2" />
    <path d="M175 236h10l-5 7z" />
    <rect x="106" y="245" width="148" height="30" fill="#fff" stroke="#111" stroke-width="2" />
    <g text-anchor="middle" font-weight="700"><text x="180" y="265">整合結果</text><text x="180" y="311">用量可能極高</text></g>
  </svg>
</template>
