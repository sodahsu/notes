<script setup>
// 代理人的圖示，放在 SVG 裡用：x、y 是頭的中心，size 是倍率
defineProps({ x: { type: Number, default: 0 }, y: { type: Number, default: 0 }, size: { type: Number, default: 1 } });
</script>
<template>
  <g :transform="`translate(${x} ${y}) scale(${size})`">
    <path d="M0 -16V-28" stroke="#111" stroke-width="2" /><circle cy="-28" r="5" />
    <rect x="-24" y="-18" width="48" height="36" rx="8" />
    <rect x="-18" y="-10" width="36" height="18" rx="9" fill="#f4f4f2" />
    <circle cx="-7" cy="-1" r="4" /><circle cx="7" cy="-1" r="4" />
  </g>
</template>
