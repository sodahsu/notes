<script setup>
defineProps({
  text: { type: String, required: true },
  title: { type: String, default: '練習指令／提示詞' },
});
</script>

<template>
  <div class="prompt">
    <div class="prompt-head"><strong>{{ title }}</strong><button class="copy" type="button">複製</button></div>
    <pre>{{ text }}</pre>
  </div>
</template>
