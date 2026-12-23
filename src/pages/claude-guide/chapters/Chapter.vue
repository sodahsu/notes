<script setup>
defineProps({
  id: { type: String, required: true },
  num: { type: String, required: true },
  stage: { type: String, required: true },
  title: { type: String, required: true },
  check: { type: String, default: undefined },
});
</script>

<template>
  <!-- open／hidden 由 LibrarySection 直接操作 DOM，這裡不可綁定，否則重繪會蓋掉讀者的展開狀態。 -->
  <details class="lab-accordion lesson" :data-stage="stage" :id="id">
    <summary><span class="lesson-index">{{ num }}</span><span class="lesson-label"><span class="lesson-stage">{{ stage }}</span><h2>{{ title }}</h2></span></summary>
    <div class="lesson-body">
      <slot />
      <div v-if="check" class="check">{{ ' ' }}<strong>核對方式</strong>｜{{ check }}</div>
      <p class="chapter-back"><a href="#chapter-index">回章節索引</a></p>
    </div>
  </details>
</template>
