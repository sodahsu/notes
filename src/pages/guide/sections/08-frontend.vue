<script setup>
import CodeBlock from "../../../components/CodeBlock.vue";
import SectionHeading from "../../../components/SectionHeading.vue";
const promptText = "這個 Worktree 只處理「會員管理」。\n先讀相關 OpenSpec 與現有專案結構，不要直接修改。\n\n請先整理：\n1. 需求範圍\n2. 會修改的元件 / route / API layer / Mock\n3. 可沿用的既有 pattern\n4. 需要驗證的 typecheck / test / Browser flow\n5. 目前規格中仍待確認的地方\n\n確認範圍後再實作，不要處理其他功能。";
</script>
<template>
<section id="frontend" class="section">
    <div class="section-card">
      <div class="section-head">
        <div><SectionHeading number="08" eyebrow="前端工程" title="前端工程流程" /><p class="chapter-subtitle">每天就跑這條 SOP</p></div>
      </div>

      <div class="sop">
        <span class="node">開獨立工作資料夾</span><span class="arrow">→</span>
        <span class="node">讀規格</span><span class="arrow">→</span>
        <span class="node">AI 製作</span><span class="arrow">→</span>
        <span class="node">自動測試</span><span class="arrow">→</span>
        <span class="node">人看修改對照</span><span class="arrow">→</span>
        <span class="node">存檔並上傳</span><span class="arrow">→</span>
        <span class="node">併回團隊版本</span>
      </div>

      <div class="grid three" style="margin-top:14px;">
        <div class="card"><strong>工作資料夾怎麼分？</strong><p>能單獨驗收的功能，各開一個。例如會員管理一個、報名流程一個。畫面、假資料、互動放在一起。</p></div>
        <div class="card"><strong>AI 助手怎麼分工？</strong><p>同一功能可以換不同 AI。進度跟著工作資料夾和版本紀錄（Git），不跟著某段聊天。</p></div>
        <div class="card"><strong>什麼叫完成？</strong><p>AI 說做好了還不算。規格對得上、自動檢查和測試通過、畫面試過、修改對照看過，才算。</p></div>
      </div>

      <details class="lab-accordion">
        <summary>工程流程與開新功能的第一段話</summary>
        <div class="detail-body">
        <div class="sop">
        <span class="node">工作整合分支</span><span class="arrow">→</span>
        <span class="node">Feature Worktree</span><span class="arrow">→</span>
        <span class="node spec">OpenSpec</span><span class="arrow">→</span>
        <span class="node">npm run dev</span><span class="arrow">→</span>
        <span class="node">AI 實作</span><span class="arrow">→</span>
        <span class="node">typecheck / test</span><span class="arrow">→</span>
        <span class="node">Diff</span><span class="arrow">→</span>
        <span class="node">Stage / Commit / Push</span><span class="arrow">→</span>
        <span class="node">整合回工作整合分支</span>
      </div>
        <p class="note"><b>工程用語原文：</b>以「可獨立驗收的完整功能」為單位。會員管理一個、報名流程一個。UI / Mock / Interaction 通常留在同一個功能 Worktree。同一功能可以換很多 AI，但功能生命週期跟著 Worktree / Git，不跟著某個聊天 session。不是 Agent 說 Done。至少要有：OpenSpec 對齊、相關 typecheck / test / build、Browser 驗證、Diff Review。</p>
        <p>工程師不需要另外一套教學。白話層往下一層，就是 branch、worktree、dev server、test、diff、commit。</p>
        <div class="prompt">
        <div class="label">開新功能時，先這樣跟 AI 說</div>
        <CodeBlock :code="promptText" />
      </div>
        </div>
      </details>
      <p class="chapter-back"><a href="#chapter-toc">回本頁目錄</a></p>
    </div>
  </section>


</template>
