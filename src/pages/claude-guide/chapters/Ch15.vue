<script setup>
import Chapter from './Chapter.vue';
import ChapterGrid from '../ChapterGrid.vue';
import ChapterPic from '../ChapterPic.vue';
import PromptBox from './PromptBox.vue';
import RoleContext from './RoleContext.vue';
import Ch15Pic from '../art/Ch15Pic.vue';

const prompt1 = `請依以下虛構的週報筆記，整理主管版摘要與待辦表格，再起草一封提醒信。不得自行補上缺少的資訊。
筆記：教育訓練報名已完成；場地預約待確認；設備由資訊組協助，確認日未定；採購文具待到貨。
輸出：① 主管摘要 100 字內；② 待辦（事項、負責人、期限、狀態）；③ 提醒信；④ 待確認清單。`;
</script>

<template>
  <Chapter
    id="ch15"
    num="15"
    stage="進階"
    title="完成一個可重複的工作流程"
    check="能產出週報草稿、核對資料、留下人工驗收結果。"
  >
    <p class="subtitle">實作：行政週報與主管回報。</p>
    <h3 id="ch15-s1" class="heading-2">1. 從原始資料到正式成果</h3>
    <ChapterGrid kind="picFirst">
      <ChapterPic><Ch15Pic /></ChapterPic>
      <ChapterGrid kind="steps" tag="ol">
        <li class="border-t border-line-soft py-2"><b>01</b>｜確認資料可用、查權限、移除多餘個資與機密。</li>
        <li class="border-t border-line-soft py-2"><b>02</b>｜列已完成、進行中、待協調。</li>
        <li class="border-t border-line-soft py-2"><b>03</b>｜找缺期限、缺負責人、互相矛盾處。</li>
        <li class="border-t border-line-soft py-2"><b>04</b>｜產出摘要、待辦表、提醒信草稿。</li>
        <li class="border-t border-line-soft py-2"><b>05</b>｜對原始資料修正，再送審或發送。</li>
        <li class="border-t border-line-soft py-2"><b>06</b>｜做成 Skill；需要時用代理人、排程產草稿。</li>
      </ChapterGrid>
    </ChapterGrid>
    <PromptBox :text="prompt1" />
    <h3 id="ch15-s2" class="heading-2">2. 進階驗收標準</h3>
    <ChapterGrid kind="checks" tag="ul">
      <li>能用專案或範本，從資料準備做到人工驗收，留查核依據。</li>
      <li>能分清原文事實和待確認。</li>
      <li>能分出提問、交辦、Code 和權限風險，用測試資料規劃交辦或小工具。</li>
      <li>能試 Skill、代理人、草稿排程、MCP 唯讀並中斷，知道怎麼通報。</li>
    </ChapterGrid>
    <div class="v2-block">
      <h3 id="ch15-s3">三職務完整工作閉環</h3>
      <p>做本職務最後一個報告案例（行政週報、財務月報、人資月報），只產草稿：</p>
      <ol class="steps">
        <li>下載素材。</li>
        <li>先提問、小量驗證。</li>
        <li>再交辦計畫及執行。</li>
        <li>比對標準答案與原始資料。</li>
        <li>依核准流程使用 Skill。</li>
        <li>可用時手動試跑排程。</li>
      </ol>
      <p>帳號沒有的功能標「未實作」。</p>
    </div>
    <RoleContext chapter="15" />
  </Chapter>
</template>
