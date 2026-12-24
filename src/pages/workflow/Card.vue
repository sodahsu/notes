<script setup>
// 和 Pic 同一組插槽與圖寬：並排的卡片圖在上、字在下
</script>
<template>
  <div class="space-y-3">
    <div class="[&_svg]:mx-auto [&_svg]:block [&_svg]:h-auto [&_svg]:w-full [&_svg]:max-w-68 md:[&_svg]:max-w-75"><slot name="pic" /></div>
    <slot />
  </div>
</template>
