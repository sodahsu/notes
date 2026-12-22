<script setup>
defineProps({
  labelledby: { type: String, default: undefined },
});
</script>

<template>
  <div class="table-wrap lab-table" role="region" tabindex="0" :aria-label="labelledby ? undefined : '表格，可左右捲動'" :aria-labelledby="labelledby">
    <span class="table-scroll-hint" aria-hidden="true">← 左右滑動查看表格 →</span>
    <slot />
  </div>
</template>
