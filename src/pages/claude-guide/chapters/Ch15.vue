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
    <p class="subtitle">實作任務：每週行政工作彙整與主管回報。</p>
    <h3 id="ch15-s1" class="heading-2">1. 從原始資料到正式成果</h3>
    <ChapterGrid kind="picFirst">
      <ChapterPic><Ch15Pic /></ChapterPic>
      <ChapterGrid kind="steps" tag="ol">
        <li class="border-t border-line-soft py-2"><b>01 準備</b>｜確認資料可使用，檢查 MCP 與資料夾權限，移除不必要個資與機密。</li>
        <li class="border-t border-line-soft py-2"><b>02 整理</b>｜依原始資料列出已完成、進行中、待協調工作。</li>
        <li class="border-t border-line-soft py-2"><b>03 檢查</b>｜辨識缺少的期限、負責人與互相矛盾的資訊。</li>
        <li class="border-t border-line-soft py-2"><b>04 產出</b>｜產出主管摘要、待辦表格及提醒 Email 草稿。</li>
        <li class="border-t border-line-soft py-2"><b>05 確認</b>｜人工核對原始資料、修正錯誤、完成送審或發送。</li>
        <li class="border-t border-line-soft py-2"><b>06 重複使用</b>｜將驗證過的流程整理成 Skill；必要時委派代理人，再設定週報草稿排程。</li>
      </ChapterGrid>
    </ChapterGrid>
    <PromptBox :text="prompt1" />
    <h3 id="ch15-s2" class="heading-2">2. 進階驗收標準</h3>
    <ChapterGrid kind="checks" tag="ul">
      <li>能建立一個專案或固定提示詞範本。</li>
      <li>能根據附件完成比對、整理或報告，並留下查核依據。</li>
      <li>能說明哪些資訊是原文事實、哪些仍須確認。</li>
      <li>能獨立完成從資料準備到人工驗收的流程。</li>
      <li>能區分提問、交辦與 Code，並說明權限風險。</li>
      <li>能以測試資料規劃交辦任務或 Code 小工具。</li>
      <li>能說明 Skill、代理人與排程差異，試行週報技能及草稿排程。</li>
      <li>能辨識 MCP 授權、唯讀測試與中斷連接方式，說明異常通報流程。</li>
    </ChapterGrid>
    <div class="v2-block">
      <h3 id="ch15-s3">三職務完整工作閉環</h3>
      <p>選本職務最後一個報告案例：</p>
      <ol class="steps">
        <li>下載素材。</li>
        <li>先提問、小量驗證。</li>
        <li>再交辦計畫及執行。</li>
        <li>比對標準答案與原始資料。</li>
        <li>依核准流程使用 Skill。</li>
        <li>可用時手動試跑排程。</li>
      </ol>
      <p>下方捷徑提供行政週報、財務月報、人資月報；一律只產出草稿。</p>
      <p>沒有實際帳號授權的功能，請以文字標示「未實作」，不可視為已執行。</p>
    </div>
    <RoleContext chapter="15" />
  </Chapter>
</template>
