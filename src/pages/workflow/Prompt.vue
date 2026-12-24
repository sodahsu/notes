<script setup>
import PromptCopy from '../../components/PromptCopy.vue';
// PromptCopy 本身沒有樣式。不支援 field-sizing 的瀏覽器由呼叫端給 min-height 露出全文。
defineProps({ text: { type: String, required: true } });
</script>
<template>
  <PromptCopy :text="text" class="max-w-[36em] [&_textarea]:block [&_textarea]:field-sizing-content [&_textarea]:w-full [&_textarea]:border [&_textarea]:border-ink [&_textarea]:bg-surface [&_textarea]:px-4 [&_textarea]:py-3 [&_button]:mt-3 [&_button]:min-h-11 [&_button]:cursor-pointer [&_button]:border [&_button]:border-ink [&_button]:px-6 [&_button]:font-semibold [&_span]:ml-3 [&_span]:text-note" />
</template>
