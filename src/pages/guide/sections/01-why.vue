<script setup>
import Btn from "../Btn.vue";
import Callout from "../Callout.vue";
import Chapter from "../Chapter.vue";
import Lead from "../Lead.vue";
import Why from "../art/Why.vue";
import Glyph from "../art/Glyph.vue";
</script>
<template>
<Chapter id="why" title="Orca 能幫什麼" description="什麼時候需要它，OpenSpec 又是什麼">
      <Lead>
        <template #pic><Why /></template>
        <p>Orca 是一個桌面程式，寫程式的 AI（coding agent）在裡面工作。AI 用你原本就有的 Claude Code 或 Codex。</p>
        <p>它把工作樹（專用資料夾）、AI 終端機、瀏覽器、修改對照、Git 和指令放在一起。</p>
        <Callout><b>Orca 不會替你</b>核准需求、保證品質，或救回每個停掉的 AI。</Callout>
      </Lead>
      <ul class="grid list-none! gap-4 pl-0! md:grid-cols-3 md:gap-6">
        <li class="flex gap-3 border-t border-line-soft pt-4 md:flex-col">
          <Glyph name="folders" label="示意圖：三個資料夾各有一個 AI，檔案分開。" class="w-20 self-start md:w-36" />
          <div><strong>各做各的，不踩檔案</strong><p class="mt-1">能單獨驗收的功能，各開一個工作樹（Worktree）。裡面的 AI 有自己的終端機和瀏覽器。</p></div>
        </li>
        <li class="flex gap-3 border-t border-line-soft pt-4 md:flex-col">
          <Glyph name="review" label="示意圖：你看修改對照。" class="w-20 self-start md:w-36" />
          <div><strong>AI 說 Done，你看過才算</strong><p class="mt-1">看修改對照（Diff）、跑測試、用瀏覽器點一遍。沒問題的修改才提交。</p></div>
        </li>
        <li class="flex gap-3 border-t border-line-soft pt-4 md:flex-col">
          <Glyph name="board" label="示意圖：看板上三個 AI，各有自己的狀態。" class="w-20 self-start md:w-36" />
          <div><strong>誰在做什麼，看得到</strong><p class="mt-1">看得到哪個 AI 在做、在等、做完或卡住。用 worker-show 指令或 Agent Dashboard 查（實驗功能，你的版本不一定有）。</p></div>
        </li>
      </ul>
      <div class="grid gap-4 md:grid-cols-2 md:items-start md:gap-6">
        <Callout><b>適合：</b>已經在用 Claude Code 或 Codex，想把幾件事分開做、同時做、做完再檢查，或在外面接著工作。<br><b>不適合：</b>只想畫甘特圖，或只用免寫程式的工具做原型。</Callout>
        <div><strong>OpenSpec 是什麼？</strong><p class="mt-1">一套寫規格的方法和工具。動工前先寫下要做什麼、怎樣算完成，換 AI 接手不用重講。它搭配 Orca 使用，不是 Orca 內建的功能。</p></div>
      </div>
      <div class="cta-row flex flex-wrap gap-4">
        <Btn href="https://orca.dev/docs" target="_blank" rel="noopener noreferrer">看 Orca 官方定位 ↗</Btn>
        <Btn href="https://orca.dev/docs/first-session" target="_blank" rel="noopener noreferrer">看官方第一個多 Agent 任務 ↗</Btn>
      </div>
      </Chapter>
</template>
