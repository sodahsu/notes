<script setup>
// 章節開頭那張圖的尺寸。放在這一層是因為 Tailwind 掃不到 chapters/ 和 art/ 裡的 class
defineProps({ small: Boolean });
</script>
<template>
  <div :class="['min-w-0 [&>svg]:mx-auto [&>svg]:block [&>svg]:h-auto [&>svg]:w-full', 'md:[&>svg]:max-w-90', small ? '[&>svg]:max-w-105' : '[&>svg]:max-w-130']"><slot /></div>
</template>
