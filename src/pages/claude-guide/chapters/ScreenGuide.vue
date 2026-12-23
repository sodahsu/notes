<script setup>
defineProps({
  no: { type: String, required: true },
  title: { type: String, required: true },
  steps: { type: Array, required: true },
  href: { type: String, required: true },
});
</script>

<template>
  <figure class="screen-guide">
    <div class="screen-heading">圖 {{ no }}｜{{ title }}<span class="small zoom-label"> · 點圖放大</span></div>
    <button :aria-label="`放大操作圖 ${no}`" class="zoom-image" type="button">
      <!-- src 用綁定，避免 Vite 把相對路徑當成模組匯入。 -->
      <img :alt="`${title}：依官方說明重繪的操作介面，非實機截圖`" loading="lazy" :src="`./claude-guide-assets/screen-${no}.png`" />
    </button>
    <figcaption>
      <ol>
        <li v-for="(step, i) in steps" :key="step"><b>{{ i + 1 }}</b> <span>{{ step }}</span></li>
      </ol>
      <p class="small">依官方文件重繪，位置及外觀非實機截圖。<a :href="href" rel="noopener noreferrer" target="_blank">開啟官方操作教學</a></p>
    </figcaption>
  </figure>
</template>
