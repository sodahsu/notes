<script setup>
import Callout from '../../components/ui/Callout.vue';
</script>
<template>
<p class="mb-4">找你的工作，照右欄選。Low、Medium、High 是要 AI 想多久，越高越慢、越花額度。</p>
<!-- 一列一張卡、黑底那欄是答案；仍用表格，欄名與對應關係讀屏聽得到 -->
<table class="block w-full text-left" aria-label="模型比較表"><thead class="block"><tr class="grid grid-cols-2 gap-px text-note text-ink-2"><th class="px-3 pb-2 font-bold md:px-6">我要做什麼</th><th class="px-3 pb-2 font-bold md:px-6">模型 · 推理起步</th></tr></thead><tbody class="grid gap-3"><tr class="grid grid-cols-2 border border-ink bg-surface"><td class="min-w-0 self-center p-3 font-bold md:px-6 md:py-4 md:text-lead">寫功能、找錯誤、檢查程式（Code Review）</td><td class="min-w-0 bg-ink p-3 text-white md:px-6 md:py-4"><strong class="block font-bold md:text-lead">GPT-6.2 Sol</strong>Medium</td></tr><tr class="grid grid-cols-2 border border-ink bg-surface"><td class="min-w-0 self-center p-3 font-bold md:px-6 md:py-4 md:text-lead">切版（把設計稿做成網頁）、畫面、介面操作、局部修正</td><td class="min-w-0 bg-ink p-3 text-white md:px-6 md:py-4"><strong class="block font-bold md:text-lead">GPT-6.1 Terra</strong>Low 起步，必要時 Medium</td></tr><tr class="grid grid-cols-2 border border-ink bg-surface"><td class="min-w-0 self-center p-3 font-bold md:px-6 md:py-4 md:text-lead">分類、資料擷取、文件整理、規則比對</td><td class="min-w-0 bg-ink p-3 text-white md:px-6 md:py-4"><strong class="block font-bold md:text-lead">GPT-6 Luna</strong>Low 起步，不夠再調高</td></tr><tr class="grid grid-cols-2 border border-ink bg-surface"><td class="min-w-0 self-center p-3 font-bold md:px-6 md:py-4 md:text-lead">規劃整套系統、大規模改寫</td><td class="min-w-0 bg-ink p-3 text-white md:px-6 md:py-4"><strong class="block font-bold md:text-lead">GPT-6.3 Astra（選單有才選得到）</strong>Low 或 Medium 起步，太難再調高</td></tr></tbody></table>
<Callout class="mt-6"><p>成果都要自己檢查，AI 也不能自行取得權限。高風險的決定不要只交給 Luna；整套系統改寫不要沒檢查就交給 Terra。</p></Callout>
<p class="mt-4 mb-4">團隊建議，非官方規定或預設值。可選模型依方案而異。</p>
<h3 class="mt-6 mb-2 text-lead font-bold">現在試一次</h3>
<ol class="list-decimal space-y-3 pl-6"><li>打開一個練習用的專案，在 Codex 輸入 /model。還沒裝？<a class="underline" href="https://learn.chatgpt.com/docs/codex/cli" target="_blank" rel="noopener noreferrer">看官方安裝說明 ↗</a></li><li>選 GPT-6.1 Terra 和 Low。</li><li>貼上這段話：「在 README（專案說明檔）最後加一句話，說明這個專案的用途。只改這個檔案，改完列出改了哪裡。」</li><li>打開 README，確認只多了那一句。</li></ol>
</template>
