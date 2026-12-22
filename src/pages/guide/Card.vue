<script setup>
// 收合區內的卡只用細線分隔；直接可見的框卡用 Tile。
defineProps({ as: { type: String, default: 'div' } });
</script>

<template><component :is="as" class="card card-line"><slot /></component></template>
