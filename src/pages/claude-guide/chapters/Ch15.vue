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
        <li class="border-t border-line-soft py-2"><b>01</b>｜確認資料可以用、檢查權限，拿掉用不到的個資和機密。</li>
        <li class="border-t border-line-soft py-2"><b>02</b>｜把工作分成已完成、進行中、待協調。</li>
        <li class="border-t border-line-soft py-2"><b>03</b>｜找出缺期限、缺負責人，或互相矛盾的地方。</li>
        <li class="border-t border-line-soft py-2"><b>04</b>｜請它寫出摘要、待辦表和提醒信草稿。</li>
        <li class="border-t border-line-soft py-2"><b>05</b>｜人工對照原始資料，改正錯誤，再送審或發送。</li>
        <li class="border-t border-line-soft py-2"><b>06</b>｜流程驗證過了，才做成 Skill；需要時再用代理人和排程產草稿。</li>
      </ChapterGrid>
    </ChapterGrid>
    <PromptBox :text="prompt1" />
    <h3 id="ch15-s2" class="heading-2">2. 進階驗收標準</h3>
    <ChapterGrid kind="checks" tag="ul">
      <li>能用專案或範本做出報告，自己從備料做到人工驗收，並留下查核依據。</li>
      <li>能分清哪些是原文事實、哪些還待確認。</li>
      <li>說得出提問、交辦和 Code 的差別與權限風險。</li><li>能用測試資料，規劃一個交辦任務或 Code 小工具。</li>
      <li>說得出 Skill、代理人和排程差在哪，並試做週報技能和草稿排程。</li><li>能辨認 MCP 授權、做唯讀測試再中斷，出狀況知道怎麼通報。</li>
    </ChapterGrid>
    <div class="v2-block">
      <h3 id="ch15-s3">三職務完整工作閉環</h3>
      <p>做本職務最後一個報告案例（行政週報、財務月報、人資月報），只產草稿：</p>
      <ol class="steps">
        <li>下載素材。</li>
        <li>先提問、小量驗證。</li>
        <li>再交辦：先看計畫，再讓它執行。</li>
        <li>比對標準答案與原始資料。</li>
        <li>依核准流程使用 Skill。</li>
        <li>有排程功能的話，手動試跑一次。</li>
      </ol>
      <p>帳號沒有的功能，標上「未實作」就好。</p>
    </div>
    <RoleContext chapter="15" />
  </Chapter>
</template>
