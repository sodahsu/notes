<script setup>
import Prompt from './Prompt.vue';
const prompt = `使用 /orchestration，把這件事拆成能同時做的幾份，排好先後：＿＿
你是主調度：派代理人去做，做完各自回報你。
每個代理人用自己的 Git worktree；會改到同一個檔案的，不要同時做。
先給我分工表，寫上用哪個模型。一分鐘沒回，就照表派。
每份做完，先看實際改動、重跑測試，再一條一條合併；沒檢查的寫「沒檢查」。
用最貴的模型、刪資料、花錢、對外送出、正式上線，要等我回覆。`;
</script>
<template>
  <!-- 對齊章節列的右欄 -->
  <div class="prompt-box md:ml-[calc(18rem+16px)] lg:ml-[calc(22rem+16px)]">
    <p>我貼這段開工：</p>
    <Prompt :text="prompt" class="not-supports-[field-sizing:content]:[&_textarea]:min-h-120 md:not-supports-[field-sizing:content]:[&_textarea]:min-h-88" />
  </div>
</template>
