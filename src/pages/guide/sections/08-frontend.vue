<script setup>
import Chapter from "../Chapter.vue";
import Steps from "../Steps.vue";
import CodeBlock from "../../../components/CodeBlock.vue";
const promptText = "這個 Worktree 只處理「會員管理」。\n先讀相關 OpenSpec 與現有專案結構，不要直接修改。\n\n請先整理：\n1. 需求範圍\n2. 會修改的元件 / route / API layer / Mock\n3. 可沿用的既有 pattern\n4. 需要驗證的 typecheck / test / Browser flow\n5. 目前規格中仍待確認的地方\n\n確認範圍後再實作，不要處理其他功能。";
const steps = [
  { pic: 'worktree', alt: '開一個新的資料夾', text: '開工作樹（Feature Worktree），從工作整合分支開' },
  { pic: 'read', alt: 'AI 讀一份規格', text: '讀 OpenSpec' },
  { pic: 'build', alt: 'AI 在寫畫面', text: 'AI 實作（npm run dev）' },
  { pic: 'test', alt: '畫面通過自動測試', text: '自動測試（typecheck／test）' },
  { pic: 'review', alt: '你在比對修改前後', text: '人看修改對照（Diff）', human: true },
  { pic: 'upload', alt: '版本往上傳', text: '存檔並上傳（Stage／Commit／Push）' },
  { pic: 'merge', alt: '兩條分支併成一條', text: '併回團隊版本（工作整合分支）' },
];
</script>
<template>
<Chapter id="frontend" title="前端工程流程" description="從讀規格到合併的順序，附開工第一段話">
      <Steps label="前端工程的七個步驟，橘色由人來做" :steps="steps">
        <p><strong>什麼叫完成？</strong></p>
        <ul>
          <li>規格（OpenSpec）對得上</li>
          <li>typecheck／test／build 通過</li>
          <li>用瀏覽器驗過</li>
          <li>看過修改對照</li>
        </ul>
      </Steps>
      <div class="grid gap-4 md:grid-cols-2 md:items-start md:gap-x-8">
        <ul>
          <li>一個能單獨驗收的功能，開一個工作樹。例如會員管理一個、報名流程一個。</li>
          <li>同一個功能可以換很多 AI 做。進度看工作樹和 Git，不看聊天紀錄。</li>
        </ul>
        <div class="prompt min-w-0">
          <div class="label">開新功能時，先這樣跟 AI 說</div>
          <CodeBlock :code="promptText" />
        </div>
      </div>
      </Chapter>
</template>
