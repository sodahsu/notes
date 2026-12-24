<script setup>
defineProps({
  text: { type: String, required: true },
  title: { type: String, default: '練習指令／提示詞' },
  // 情境標題收進框頭，不用另外佔一行
  heading: { type: String, default: undefined },
  level: { type: String, default: 'h4' },
  headingId: { type: String, default: undefined },
});
</script>

<template>
  <div class="prompt">
    <div class="prompt-head"><component :is="level" v-if="heading" :id="headingId" class="m-0 min-w-0 flex-1 text-note">{{ heading }}</component><strong v-else>{{ title }}</strong><button class="copy" type="button">複製</button></div>
    <pre>{{ text }}</pre>
  </div>
</template>
