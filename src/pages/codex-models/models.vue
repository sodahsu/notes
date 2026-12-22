<script setup>
import ModelReasoningTable from '../../components/ModelReasoningTable.vue';
import Accordion from '../../components/Accordion.vue';
</script>
<template>
<p>第一次選模型：先找出你的工作在哪一列，照右邊選就好。Low、Medium、High 是要 AI 想多久，越高越慢、越花額度。</p>
<div class="table-wrap" tabindex="0" role="region" aria-label="模型比較表"><table><thead><tr><th>我要做什麼</th><th>模型 · 推理起步</th></tr></thead><tbody><tr><td data-label="我要做什麼">寫功能、找錯誤、檢查程式（Code Review）</td><td data-label="模型 · 推理起步"><strong>GPT-6.2 Sol</strong> · Medium</td></tr><tr><td data-label="我要做什麼">切版、畫面、介面操作、局部修正</td><td data-label="模型 · 推理起步"><strong>GPT-6.1 Terra</strong> · Low 起步，必要時 Medium</td></tr><tr><td data-label="我要做什麼">分類、資料擷取、文件整理、規則比對</td><td data-label="模型 · 推理起步"><strong>GPT-6 Luna</strong> · Low 起步，不夠再調高</td></tr><tr><td data-label="我要做什麼">規劃整套系統、大規模改寫</td><td data-label="模型 · 推理起步"><strong>GPT-6.3 Astra（選單有才選得到）</strong> · Low 或 Medium 起步，太難再調高</td></tr></tbody></table></div>
<div class="note warning">不管選哪個，成果都要自己檢查，AI 可能出錯，也不能自行取得權限。高風險的決定不要只交給 Luna；整套系統改寫不要沒檢查就交給 Terra。</div>
<p>這是團隊建議，不是官方規定，也不是軟體的預設值。你能選的模型依方案而異，輸入 /model 就看得到。</p>
<Accordion title="新對話預設 Astra：CLI 版本與 12-23 起舊對話改版"><p>CLI 請更新到最新版（0.179.0）。0.178.0 起，未設定模型的符合資格帳號，新對話預設 Astra；要省用量可自選 Sol（教材建議）。GPT-5.6 Sol／Terra 的舊對話 12-23 起改用 6.2 Sol／6.1 Terra（<a href="https://learn.chatgpt.com/docs/changelog" target="_blank" rel="noopener noreferrer">更新紀錄</a>）。</p></Accordion>
<ModelReasoningTable model="選哪個 AI 來做。官方建議多數工作先用 Sol，複雜的用 Astra，小型重複的用 Luna，看圖判斷的用 Terra。" reasoning="要它想多久，也叫推理程度（Effort）。強的模型想一下，可能比弱的模型想很久更合適。" collaboration="要不要多個 AI 分頭做。工作能拆成互不干擾的幾份時才適合，最後再整合。" />
</template>
