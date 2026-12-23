<script setup>
import Container from "../../../components/ui/Container.vue";
import NextTopic from "../../../components/NextTopic.vue";
</script>
<template>
<Container class="guide-tail guide-narrow">
<nav class="chapter-quick-links mt-6 border-t border-ink pt-6" aria-label="遇到問題查這裡">
    <p class="font-bold">遇到問題查這裡</p>
    <ul class="flex flex-wrap gap-x-6">
      <li><a class="inline-flex min-h-11 items-center font-bold underline underline-offset-4" href="#problems">常見痛點</a></li>
      <li><a class="inline-flex min-h-11 items-center font-bold underline underline-offset-4" href="#watchdog">心跳與故障處理</a></li>
      <li><a class="inline-flex min-h-11 items-center font-bold underline underline-offset-4" href="#reference">名詞與指令速查</a></li>
    </ul>
  </nav>


<NextTopic class="next-topic" :links="[{href:'codex-models.html#dispatch',title:'Orca 派工建議',description:'分派 AI 前，查每種工作建議用哪個 Codex 模型、想多深。'}]" />
<div class="sources mt-3 mb-6 text-note text-ink-2 [&_a]:underline [&_a]:underline-offset-4">介面圖來自 Orca 官網與官方文件，換班案例是中文介面截圖。功能隨版本與授權而異。</div>
</Container>
</template>
