<script setup>
// 我的圖示，放在 SVG 裡用：x、y 是中心，size 是倍率。橘色只代表我，別人用灰色（HUB-36）
defineProps({ x: { type: Number, default: 0 }, y: { type: Number, default: 0 }, size: { type: Number, default: 1 }, color: { type: String, default: '#ff4a1c' } });
</script>
<template>
  <g :transform="`translate(${x} ${y}) scale(${size})`" :fill="color">
    <circle cy="-14" r="10" /><path d="M-18 20V12a18 14 0 0 1 36 0v8z" />
  </g>
</template>
