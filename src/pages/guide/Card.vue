<script setup>
// 收合區內的卡只用細線分隔；直接可見的框卡用 Tile。
defineProps({ as: { type: String, default: 'div' } });
</script>

<template><component :is="as" class="card min-w-0 border-t border-line-soft pt-4"><slot /></component></template>
