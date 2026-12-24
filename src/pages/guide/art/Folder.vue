<script setup>
// 資料夾外框，放在 SVG 裡用：x、y 是左上角
defineProps({ x: Number, y: Number, width: Number, height: Number });
</script>
<template><path :d="`M${x} ${y}h${Math.round(width * .4)}v8h${width - Math.round(width * .4)}v${height - 8}h-${width}z`" fill="#f4f4f2" stroke="#111" stroke-width="2" /></template>
