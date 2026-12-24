<script setup>
import Glyph from './art/Glyph.vue';
// 一格一步：小圖加一句。human 是要由人來做的步驟（HUB-31），插槽放在最後一格
defineProps({ label: { type: String, required: true }, steps: { type: Array, required: true } });
</script>
<template>
  <div class="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4">
    <ol class="contents list-none!" :aria-label="label">
      <li v-for="(step, i) in steps" :key="step.text" :class="['flex min-w-0 flex-col items-center gap-1 border-2 p-2 text-center', step.human ? 'border-accent' : 'border-line-soft']">
        <Glyph :name="step.pic" :label="`示意圖：${step.alt}`" class="w-20 md:w-36" />
        <p class="text-note"><span :class="['mr-1 inline-block px-1.5 font-bold', step.human ? 'bg-accent' : 'bg-ink text-white']">{{ i + 1 }}</span>{{ step.text }}</p>
      </li>
    </ol>
    <div class="flex min-w-0 flex-col justify-center gap-2 p-2 text-note md:text-body"><slot /></div>
  </div>
</template>
