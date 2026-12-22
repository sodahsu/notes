<script setup>
import SectionHeading from "../../../components/SectionHeading.vue";
import NextTopic from "../../../components/NextTopic.vue";
</script>
<template>
<section class="section">
    <div class="section-card">
      <details class="lab-accordion">
        <summary>最後記住三種責任</summary>
        <div class="detail-body">
        <div class="grid three">
        <div class="card"><strong>PM／PO／SA</strong><p>來源 → 計畫 → 核准規則 → Scenario → 變更可追溯</p></div>
        <div class="card"><strong>設計／工程／QA</strong><p>規格 → 原型／實作 → 測試證據 → Diff → 人工驗收</p></div>
        <div class="card"><strong>資安／維運／主管</strong><p>權限與風險 → 上線 Gate → 回復方案 → 維運交接</p></div>
      </div>
        </div>
      </details>
      <p class="note"><b>一句話：</b>Orca 管工作上下文與 Agent 協作；OpenSpec 管規格；Heartbeat 與 Watchdog 幫你及早發現停滯。</p>
      <p class="note"><a href="#reference">需要查 CLI 或術語？前往名詞與指令速查 →</a></p>
    </div>
  </section>

<nav class="chapter-quick-links section-card" aria-label="遇到問題查這裡">
    <p>遇到問題查這裡</p>
    <ul>
      <li><a href="#problems">常見痛點</a></li>
      <li><a href="#watchdog">心跳與故障處理</a></li>
      <li><a href="#reference">名詞與指令速查</a></li>
    </ul>
  </nav>


<NextTopic class="next-topic" :links="[{href:'codex-models.html#dispatch',title:'Orca 派工建議',description:'分派 Worker 前，查各角色與任務建議用哪個 Codex 模型與推理程度。'}]" />
<div class="sources">介面圖來源：Orca 官網與 Orca Docs；AI 換班案例使用你提供的 Orca 中文介面截圖。產品功能隨版本與授權而異。本網站的內容維護契約見 <a href="https://github.com/sodahsu/notes/blob/main/SPEC.md" target="_blank" rel="noopener noreferrer">SPEC.md</a>。</div>



</template>
