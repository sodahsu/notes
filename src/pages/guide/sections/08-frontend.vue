<script setup>
import Flow from "../Flow.vue";
import CodeBlock from "../../../components/CodeBlock.vue";
const promptText = "這個 Worktree 只處理「會員管理」。\n先讀相關 OpenSpec 與現有專案結構，不要直接修改。\n\n請先整理：\n1. 需求範圍\n2. 會修改的元件 / route / API layer / Mock\n3. 可沿用的既有 pattern\n4. 需要驗證的 typecheck / test / Browser flow\n5. 目前規格中仍待確認的地方\n\n確認範圍後再實作，不要處理其他功能。";
</script>
<template>
<section id="frontend" class="section">
    <div class="section-card">
      <div class="section-head">
        <div><p class="chapter-group">每天怎麼用</p><h2>前端工程流程</h2><p class="chapter-subtitle">每天照這個順序做</p></div>
      </div>

      <Flow :steps="['開獨立資料夾', '讀規格', 'AI 製作', '自動測試', '人看修改對照|human', '存檔並上傳', '併回團隊版本']" />

      <div>
        <div class="card tile"><strong>什麼叫完成？</strong><p>AI 說做好了還不算。規格、測試、畫面和修改對照都過了才算。</p></div>
      </div>

      <details class="lab-accordion">
        <summary>工程流程與開新功能的第一段話</summary>
        <div class="detail-body">
        <Flow :steps="['工作整合分支', 'Feature Worktree', 'OpenSpec', 'npm run dev', 'AI 實作', 'typecheck / test', 'Diff', 'Stage / Commit / Push', '整合回工作整合分支']" />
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
