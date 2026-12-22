<script setup>
import { onMounted, ref } from 'vue';
import { copyPre } from '../../components/copy-text.js';
// 靜態 HTML 不輸出按鈕：沒有 JavaScript 時按了也不會動。
const ready = ref(false);
const status = ref('');
onMounted(() => { ready.value = true; });
async function copy(event) {
  const button = event.currentTarget;
  status.value = '';
  const ok = await copyPre(button.closest('.role-prompt').querySelector('pre'), button);
  status.value = ok ? '已複製提示詞' : '已選取文字，請手動複製';
}
</script>
<template>
  <div v-if="ready" class="prompt-copy mt-2 flex flex-wrap items-center gap-3">
    <button type="button" class="lab-button lab-button-secondary py-2! font-semibold" @click="copy">複製這段 Prompt</button>
    <span role="status">{{ status }}</span>
  </div>
</template>
