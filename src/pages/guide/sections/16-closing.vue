<script setup>
import Card from "../Card.vue";
import Fold from "../Fold.vue";
import Container from "../../../components/ui/Container.vue";
import NextTopic from "../../../components/NextTopic.vue";
</script>
<template>
<section class="section mt-3 md:mt-6">
    <Container class="section-card border-t border-ink pt-6 md:pt-12 [:where(&>*+*)]:mt-4 md:[:where(&>*+*)]:mt-6">
      <Fold title="最後記住三種責任">
        <p class="note"><a href="#reference">需要查指令或術語？前往名詞與指令速查 →</a></p>
        <p class="note"><b>一句話：</b>Orca 帶 AI 做事，OpenSpec 記規格，定期回報讓你早點發現卡住。</p>
        <div class="grid gap-4 md:gap-6 md:grid-cols-3 my-4">
        <Card><strong>PM／PO／SA</strong><p>來源 → 計畫 → 核准規則 → Scenario → 變更可追溯</p></Card>
        <Card><strong>設計／工程／QA</strong><p>規格 → 原型／實作 → 測試證據 → Diff → 人工驗收</p></Card>
        <Card><strong>資安／維運／主管</strong><p>權限與風險 → 上線 Gate → 回復方案 → 維運交接</p></Card>
      </div>
        </Fold>
    </Container>
  </section>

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
<div class="sources mt-3 mb-6 text-note text-ink-2 [&_a]:underline [&_a]:underline-offset-4">介面圖來自 Orca 官網與官方文件，換班案例是中文介面截圖。功能隨版本與授權而異。內容契約見 <a href="https://github.com/sodahsu/notes/blob/main/SPEC.md" target="_blank" rel="noopener noreferrer">SPEC.md</a>。</div>
</Container>
</template>
