<script setup>
import Chapter from './Chapter.vue';
import PromptBox from './PromptBox.vue';
import RoleContext from './RoleContext.vue';
import ScreenGuide from './ScreenGuide.vue';

const steps10 = [
  '確認主任務和範圍',
  '核對實際子任務、輸出與來源',
];

const prompt1 = '請處理這份虛構週報資料。先規劃：資料整理者只列來源事實；報告撰寫者依已確認資料完成草稿；審查者檢查數字、期限與缺漏。如支援子代理人再委派，否則依序執行並說明。主代理人最後彙整，等我核准，不要寄送或修改來源。';
</script>

<template>
  <Chapter
    id="ch11"
    num="11"
    stage="進階"
    title="代理人（Agent）：讓 AI 執行與分工"
    check="能核對代理人工作紀錄、來源、草稿與審查結果。"
  >
    <ScreenGuide no="10" title="代理人：任務與結果查核" :steps="steps10" href="https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork" />
    <h3 id="ch11-s1" class="heading-2">1. 不同概念的分工</h3>
    <ul>
      <li><strong>代理人（Agent）：</strong>你給目標，它自己規劃、用工具、分幾步做完。</li>
      <li><strong>子代理人（Subagent）：</strong>代理人另外找的幫手，只做其中一件事，例如查來源、查數字或找缺漏。</li>
      <li><a href="#ch10">技能</a>是固定的做事方法；<a href="#ch13">連接器</a>讓它接上核准的外部工具。</li>
    </ul>
    <h3 id="ch11-s2" class="heading-2">2. 練習交辦分工</h3>
    <ol class="steps">
      <li>開新對話交辦，限定資料和成果，用手動核准（Manual）。</li>
      <li>需要分工時，可要求 Claude 在功能支援時使用子代理人；由主代理人彙整結果。</li>
      <li>查任務紀錄，看它有沒有把工作派出去、又收回結果。沒有的話，它只是自己分步驟做。</li>
      <li><p>核對每個角色的輸出與來源。</p><p>未經核准不發信、刪檔、外傳或改正式系統。</p></li>
    </ol>
    <h3 id="ch11-s3" class="heading-2">3. 實作｜週報分工</h3>
    <PromptBox :text="prompt1" />
    <p class="normal">驗收：有來源、有草稿、有審查結果，且主代理人說明仍待確認的事項。</p>
    <p class="small">能不能用子代理人，要看帳號、版本和管理員設定；舊版只有 Cowork 和 Claude Code 能用。簡單任務不用分工。想在 Code 自訂子代理人，請找技術同仁。</p>
    <div class="v2-block">
      <h3 id="ch11-s4">代理人失敗處理與額度控制</h3>
      <p>如果審查者失敗或額度不夠，先保留已有的結果，並標明「未驗證」。接著停下來，或改用一個代理人逐項檢查，不要一直重派。</p>
    </div>
    <RoleContext chapter="11" />
  </Chapter>
</template>
