<script setup>
import Callout from '../../components/ui/Callout.vue';
import PickIcon from './PickIcon.vue';
import Gauge from './Gauge.vue';
import TryPic from './TryPic.vue';
</script>
<template>
<p class="mb-3">寫功能和找錯誤用 GPT-6.2 Sol（Medium）；切版用 Terra、資料整理用 Luna，都從 Low 起步。</p>
<p class="mb-3">Low、Medium、High 和格數是要 AI 想多久，越高越慢、越花額度。</p>
<!-- 一列一張卡、黑底那欄是答案；仍用表格，欄名與對應關係讀屏聽得到 -->
<table class="block w-full text-left" aria-label="模型比較表"><thead class="block"><tr class="grid grid-cols-2 gap-px text-note text-ink-2"><th class="px-3 pb-2 font-bold md:px-6">我要做什麼</th><th class="px-3 pb-2 font-bold md:px-6">模型 · 推理起步</th></tr></thead><tbody class="grid gap-2 md:gap-3"><tr class="grid grid-cols-2 border border-ink bg-surface"><td class="min-w-0 self-center p-2 leading-6 md:leading-normal md:px-6 md:py-4 md:text-lead"><PickIcon kind="code" />寫功能、找錯誤、檢查程式（Code Review）</td><td class="min-w-0 bg-ink p-2 leading-6 text-white md:leading-normal md:px-6 md:py-4"><strong class="block font-bold md:text-lead">GPT-6.2 Sol</strong>Medium<Gauge :start="2" /></td></tr><tr class="grid grid-cols-2 border border-ink bg-surface"><td class="min-w-0 self-center p-2 leading-6 md:leading-normal md:px-6 md:py-4 md:text-lead"><PickIcon kind="layout" />切版（把設計稿做成網頁）、畫面、介面操作、局部修正</td><td class="min-w-0 bg-ink p-2 leading-6 text-white md:leading-normal md:px-6 md:py-4"><strong class="block font-bold md:text-lead">GPT-6.1 Terra</strong>Low 起步，必要時 Medium<Gauge :start="1" :up-to="2" /></td></tr><tr class="grid grid-cols-2 border border-ink bg-surface"><td class="min-w-0 self-center p-2 leading-6 md:leading-normal md:px-6 md:py-4 md:text-lead"><PickIcon kind="sort" />分類、資料擷取、文件整理、規則比對</td><td class="min-w-0 bg-ink p-2 leading-6 text-white md:leading-normal md:px-6 md:py-4"><strong class="block font-bold md:text-lead">GPT-6 Luna</strong>Low 起步，不夠再調高<Gauge :start="1" /></td></tr><tr class="grid grid-cols-2 border border-ink bg-surface"><td class="min-w-0 self-center p-2 leading-6 md:leading-normal md:px-6 md:py-4 md:text-lead"><PickIcon kind="rewrite" />規劃整套系統、大規模改寫</td><td class="min-w-0 bg-ink p-2 leading-6 text-white md:leading-normal md:px-6 md:py-4"><strong class="block font-bold md:text-lead">GPT-6.3 Astra（選單有才選得到）</strong>Low 或 Medium 起步，太難再調高<Gauge :start="1" :up-to="2" /></td></tr></tbody></table>
<Callout class="mt-4" aria-label="安全提醒"><p>成果都要自己檢查，AI 也不能自行取得權限。高風險的決定不要只交給 Luna；整套系統改寫不要沒檢查就交給 Terra。</p></Callout>
<p class="mt-2 mb-2">團隊建議，非官方規定或預設值。可選模型依方案而異。</p>
<!-- 標題橫跨兩欄；手機依序是標題、圖、步驟 -->
<div class="mt-8 flex flex-col gap-3 md:grid md:gap-y-4 md:grid-cols-[3fr_2fr] md:items-center md:gap-x-6">
<h3 class="order-1 text-lead font-bold md:col-span-2">現在試一次</h3><ol class="order-3 md:col-start-2 md:row-start-2 list-decimal space-y-1 pl-6"><li>打開一個練習用的專案，在 Codex 輸入 /model。還沒裝？<a class="underline" href="https://learn.chatgpt.com/docs/codex/cli" target="_blank" rel="noopener noreferrer">看官方安裝說明 ↗</a></li><li>選 GPT-6.1 Terra 和 Low。</li><li>貼上這段話：「在 README（專案說明檔）最後加一句話，說明這個專案的用途。只改這個檔案，改完列出改了哪裡。」</li><li>打開 README，確認只多了那一句。</li></ol>
<div class="order-2 md:col-start-1 md:row-start-2 [&_svg]:mx-auto [&_svg]:block [&_svg]:h-auto [&_svg]:w-full [&_svg]:max-w-105"><TryPic /></div>
</div>
</template>
