<script setup>
// 主要內容直接攤開；查表、只用一次、長範例和補充資料才收合（HUB-34 的例外）
import Disclosure from '../../components/ui/Disclosure.vue';
defineProps({ id: { type: String, required: true }, title: { type: String, required: true }, summary: { type: String, required: true }, open: Boolean });
</script>
<template>
  <!-- 章節 id 放在區塊本身：錨點直接跳得到；收合的由 client.js 打開 -->
  <div v-if="open" :id="id" class="chapter">
    <div class="md:grid md:grid-cols-[18rem_minmax(0,1fr)] md:items-baseline md:gap-x-4 lg:grid-cols-[22rem_minmax(0,1fr)]">
      <h3 class="text-lead font-bold">{{ title }}</h3>
      <p class="mt-1 text-ink-2 md:mt-0">{{ summary }}</p>
    </div>
    <div class="mt-6 space-y-4"><slot /></div>
  </div>
  <Disclosure v-else :id="id" class="chapter-row">
    <template #summary><h3>{{ title }}</h3><span>{{ summary }}</span></template>
    <slot />
  </Disclosure>
</template>
