<script setup>
import FlowMap from "../../../components/FlowMap.vue";
import SectionHeading from "../../../components/SectionHeading.vue";
</script>
<template>
<section id="why" class="section">
    <div class="section-card">
      <div class="section-head">
        <div><SectionHeading number="01" eyebrow="入門" title="Orca 能幫什麼" /><p class="chapter-subtitle">什麼時候值得使用 Orca？</p></div>
        <p>只問一個問題，用一般聊天就好。要幾個 AI 同時做事，才需要 Orca。</p>
      </div>
      <FlowMap label="你交代工作，三個 AI 助手分頭做畫面、程式和文件，最後由你檢查成果" from="你|交代工作" :items="['AI 助手|畫面','AI 助手|程式','AI 助手|文件']" to="你|檢查成果" people />
      <div class="callout"><b>Orca 不會替你</b>核准需求、保證品質，或救回每個停掉的 AI。</div>
      <details class="lab-accordion">
        <summary>Orca 解決哪三件事與官方文件</summary>
        <div class="detail-body">
        <div class="callout"><b>適合：</b>已經使用 Claude Code、Codex 等 coding agent，且需要多工、隔離、Review、驗收或遠端工作的人。<b>不適合：</b>只想做甘特圖、純 no-code 原型，或期待 Orca 自動替你核准需求、保證程式品質與恢復所有 Worker。</div>
        <div class="grid three">
        <div class="card accent"><strong>多個功能，不再互相踩檔案</strong><p>每個可獨立驗收的功能使用自己的 Git Worktree。Agent 有自己的工作目錄、終端機與瀏覽器上下文。</p></div>
        <div class="card"><strong>AI 做完，不必只相信它說 Done</strong><p>在同一個地方看 Diff、跑測試、操作 Browser，再決定哪些變更可以提交。</p></div>
        <div class="card"><strong>多個 Agent，不再只靠記憶追蹤</strong><p>用 Orchestration 管 Run、Task、Dispatch；用 worker-show 或 Agent Dashboard（實驗功能，你的版本不一定有）看誰在工作、等待、完成或受阻。</p></div>
      </div>
        <div class="grid two" style="margin-top:14px;">
        <div class="card"><strong>Orca 是什麼？</strong><p>一個 AI coding-agent 開發環境，把 Worktree、Agent Terminal、Browser、Diff、Git 與 CLI 放在一起。你仍使用自己已經有的 Claude Code、Codex 等 Agent。</p></div>
        <div class="card"><strong>OpenSpec 是什麼？</strong><p>與 Orca 搭配使用的規格方法／工具，不是 Orca 內建的 PM 功能。用來記錄需求意圖、驗收條件與已驗證行為，避免每次換 Agent 都重新解釋。</p></div>
      </div>
        <div class="cta-row">
        <a class="btn" href="https://orca.dev/docs" target="_blank" rel="noopener noreferrer">看 Orca 官方定位 ↗</a>
        <a class="btn" href="https://orca.dev/docs/first-session" target="_blank" rel="noopener noreferrer">看官方第一個多 Agent 任務 ↗</a>
      </div>
        </div>
      </details>
      <p class="chapter-back"><a href="#chapter-toc">回本頁目錄</a></p>
    </div>
  </section>


</template>
