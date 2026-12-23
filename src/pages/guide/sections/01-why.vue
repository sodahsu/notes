<script setup>
import Btn from "../Btn.vue";
import Callout from "../Callout.vue";
import Card from "../Card.vue";
import Chapter from "../Chapter.vue";
import FlowMap from "../../../components/FlowMap.vue";
</script>
<template>
<Chapter id="why" title="Orca 能幫什麼" description="什麼時候需要它，OpenSpec 又是什麼">
      <p>只問一個問題，用一般聊天就好。要幾個 AI 同時做事，才需要 Orca。</p>
      <div class="duo max-md:[&>.flow-map]:my-2! md:flex md:items-center md:gap-12 md:[&>.flow-map]:w-1/2! md:[&>.flow-map]:shrink-0">
        <FlowMap label="你交代工作，三個 AI 助手分頭做畫面、程式和文件，最後由你檢查成果" from="你|交代工作" :items="['AI 助手|畫面','AI 助手|程式','AI 助手|文件']" to="你|檢查成果" people />
        <Callout><b>Orca 不會替你</b>核准需求、保證品質，或救回每個停掉的 AI。</Callout>
      </div>
        <div class="grid gap-4 md:gap-6 md:grid-cols-2">
        <Card><strong>Orca 是什麼？</strong><p>一個桌面程式，也就是給寫程式的 AI（coding agent）用的開發環境。</p>
        <p>你可以同時開好幾個 AI，讓它們各自在工作樹（Worktree，這份工作專用的獨立資料夾）做事，再到同一個畫面看進度、檢查修改。</p>
        <p>AI 用你原本就有的 Claude Code 或 Codex。</p></Card>
        <Card><strong>OpenSpec 是什麼？</strong><p>一套寫規格的方法和工具：動工前先寫下要做什麼、怎樣算完成，換一個 AI 接手也不用重講。它和 Orca 搭配使用，不是 Orca 內建的功能。</p></Card>
      </div>
      <div class="detail-body max-w-none!">
        <h3>Orca 解決哪三件事與官方文件</h3>
        <p>Orca 把 Worktree、Agent Terminal、Browser、Diff、Git 與 CLI 放在一起。</p>
        <Callout><b>適合：</b>已經使用 Claude Code、Codex 等 coding agent，且需要多工、隔離、Review、驗收或遠端工作的人。<b>不適合：</b>只想做甘特圖、純 no-code 原型。</Callout>
        <div class="grid gap-4 md:gap-6 md:grid-cols-3 my-4">
        <Card class="accent"><strong>多個功能，不再互相踩檔案</strong><p>每個可獨立驗收的功能使用自己的 Git Worktree。Agent 有自己的工作目錄、終端機與瀏覽器上下文。</p></Card>
        <Card><strong>AI 做完，不必只相信它說 Done</strong><p>在同一個地方看 Diff、跑測試、操作 Browser，再決定哪些變更可以提交。</p></Card>
        <Card><strong>多個 Agent，不再只靠記憶追蹤</strong><p>用 Orchestration 管 Run、Task、Dispatch。</p>
        <p>用 worker-show 或 Agent Dashboard（實驗功能，你的版本不一定有）看誰在工作、等待、完成或受阻。</p></Card>
      </div>
        <div class="cta-row mt-3 flex flex-wrap gap-4">
        <Btn href="https://orca.dev/docs" target="_blank" rel="noopener noreferrer">看 Orca 官方定位 ↗</Btn>
        <Btn href="https://orca.dev/docs/first-session" target="_blank" rel="noopener noreferrer">看官方第一個多 Agent 任務 ↗</Btn>
      </div>
      </div>
      </Chapter>


</template>
