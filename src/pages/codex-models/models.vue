<script setup>
import ModelReasoningTable from '../../components/ModelReasoningTable.vue';
import Callout from '../../components/ui/Callout.vue';
import Disclosure from '../../components/ui/Disclosure.vue';
</script>
<template>
<p class="mb-4">第一次選模型：找你的工作，照右欄選。Low、Medium、High 是要 AI 想多久，越高越慢、越花額度。</p>
<!-- 一列一張卡、黑底那欄是答案；仍用表格，欄名與對應關係讀屏聽得到 -->
<table class="block w-full text-left" aria-label="模型比較表"><thead class="block"><tr class="grid grid-cols-2 gap-px text-note text-ink-2"><th class="px-3 pb-2 font-bold md:px-6">我要做什麼</th><th class="px-3 pb-2 font-bold md:px-6">模型 · 推理起步</th></tr></thead><tbody class="grid gap-3"><tr class="grid grid-cols-2 border border-ink bg-surface"><td class="min-w-0 self-center p-3 font-bold md:px-6 md:py-4 md:text-lead">寫功能、找錯誤、檢查程式（Code Review）</td><td class="min-w-0 bg-ink p-3 text-white md:px-6 md:py-4"><strong class="block font-bold md:text-lead">GPT-6.2 Sol</strong>Medium</td></tr><tr class="grid grid-cols-2 border border-ink bg-surface"><td class="min-w-0 self-center p-3 font-bold md:px-6 md:py-4 md:text-lead">切版（把設計稿做成網頁）、畫面、介面操作、局部修正</td><td class="min-w-0 bg-ink p-3 text-white md:px-6 md:py-4"><strong class="block font-bold md:text-lead">GPT-6.1 Terra</strong>Low 起步，必要時 Medium</td></tr><tr class="grid grid-cols-2 border border-ink bg-surface"><td class="min-w-0 self-center p-3 font-bold md:px-6 md:py-4 md:text-lead">分類、資料擷取、文件整理、規則比對</td><td class="min-w-0 bg-ink p-3 text-white md:px-6 md:py-4"><strong class="block font-bold md:text-lead">GPT-6 Luna</strong>Low 起步，不夠再調高</td></tr><tr class="grid grid-cols-2 border border-ink bg-surface"><td class="min-w-0 self-center p-3 font-bold md:px-6 md:py-4 md:text-lead">規劃整套系統、大規模改寫</td><td class="min-w-0 bg-ink p-3 text-white md:px-6 md:py-4"><strong class="block font-bold md:text-lead">GPT-6.3 Astra（選單有才選得到）</strong>Low 或 Medium 起步，太難再調高</td></tr></tbody></table>
<Callout class="mt-6"><p>不管選哪個，成果都要自己檢查，AI 可能出錯，也不能自行取得權限。高風險的決定不要只交給 Luna；整套系統改寫不要沒檢查就交給 Terra。</p></Callout>
<p class="mt-4 mb-4">這是團隊建議，非官方規定或預設值。可選模型依方案而異。</p>
<h3 class="mt-6 mb-2 text-lead font-bold">現在試一次</h3>
<ol class="mb-6 list-decimal space-y-1 pl-6"><li>打開一個練習用的專案，在 Codex 輸入 /model。</li><li>選 GPT-6.2 Sol 和 Medium。</li><li>交給它一件小事：「把 README（專案說明檔）的錯字改掉，只改這個檔案，改完告訴我改了哪裡」。</li><li>做完打開修改內容看一遍。</li></ol>
<Disclosure title="新對話預設 Astra：版本與 12-23 起舊對話改版"><p>CLI 請更新到最新版（0.179.0）。0.178.0 起，未設定模型的符合資格帳號，新對話預設 Astra；要省用量可自選 Sol（教材建議）。GPT-5.6 Sol／Terra 的舊對話 12-23 起改用 6.2 Sol／6.1 Terra（<a class="underline" href="https://learn.chatgpt.com/docs/changelog" target="_blank" rel="noopener noreferrer">更新紀錄</a>）。</p></Disclosure>
<ModelReasoningTable model="選哪個 AI 來做。官方建議多數工作先用 Sol，複雜的用 Astra，小型重複的用 Luna，看圖判斷的用 Terra。" reasoning="要它想多久，也叫推理程度（Effort）。強的模型想一下，可能比弱的模型想很久更合適。" collaboration="要不要多個 AI 分頭做。工作能拆成互不干擾的幾份時才適合，最後再整合。" />
</template>
