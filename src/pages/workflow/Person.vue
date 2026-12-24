<script setup>
// 我的圖示，放在 SVG 裡用：x、y 是中心，size 是倍率。橘色只給人（HUB-31）
defineProps({ x: { type: Number, default: 0 }, y: { type: Number, default: 0 }, size: { type: Number, default: 1 } });
</script>
<template>
  <g :transform="`translate(${x} ${y}) scale(${size})`" fill="#ff4a1c">
    <circle cy="-14" r="10" /><path d="M-18 20V12a18 14 0 0 1 36 0v8z" />
  </g>
</template>
