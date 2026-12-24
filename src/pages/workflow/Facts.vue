<script setup>
// 一列一件事：左欄詞、右欄說明，欄寬同章節列。mine 的標籤和 Steps.vue 一樣（HUB-31）
defineProps({ items: { type: Array, required: true } });
</script>
<template>
  <dl class="space-y-4">
    <div v-for="item in items" :key="item.term" class="md:grid md:grid-cols-[18rem_minmax(0,1fr)] md:items-start md:gap-x-4 lg:grid-cols-[22rem_minmax(0,1fr)]">
      <dt class="font-bold">{{ item.term }}<span v-if="item.mine" class="ml-2 inline-block border border-accent bg-accent px-1.5 text-xs font-bold">由我決定</span></dt>
      <dd class="mt-1 md:mt-0">
        <p>{{ item.text }}</p>
        <p v-if="item.note" class="mt-2 text-ink-2">{{ item.note }}</p>
      </dd>
    </div>
  </dl>
</template>
