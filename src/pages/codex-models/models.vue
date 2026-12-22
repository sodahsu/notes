<script setup>
import ModelReasoningTable from '../../components/ModelReasoningTable.vue';
import Accordion from '../../components/Accordion.vue';
</script>
<template>
<p>第一次選模型：看手上的工作屬於哪一列。</p>
<div class="table-wrap" tabindex="0" role="region" aria-label="模型比較表"><table><thead><tr><th>我要做什麼</th><th>模型 · 推理起步</th></tr></thead><tbody><tr><td data-label="我要做什麼">功能開發、除錯、整合、程式碼審查（Code Review）</td><td data-label="模型 · 推理起步"><strong>GPT-6.2 Sol</strong> · Medium</td></tr><tr><td data-label="我要做什麼">切版、畫面、介面操作、局部修正</td><td data-label="模型 · 推理起步"><strong>GPT-6.1 Terra</strong> · Low 起步，必要時 Medium</td></tr><tr><td data-label="我要做什麼">分類、資料擷取、文件整理、規則比對</td><td data-label="模型 · 推理起步"><strong>GPT-6 Luna</strong> · Low–High 依任務調整</td></tr><tr><td data-label="我要做什麼">架構、跨系統除錯、重大重構</td><td data-label="模型 · 推理起步"><strong>GPT-6.3 Astra（選單有才選得到）</strong> · Low–Medium，再依難度升級</td></tr></tbody></table></div>
<div class="note warning">不適合：Luna 不宜獨立承擔高風險架構決策；Terra 不宜在未驗證下接管整套系統重構。所有模型都必須檢查實際成果，不能保證正確或自行取得權限。</div>
<p>以上是團隊派工建議，不代表官方固定用量，推理程度也不是客戶端預設值。可選模型依方案而異，用 /model 查看。</p>
<Accordion title="新對話預設 Astra：CLI 版本與 12-23 起舊對話改版"><p>CLI 請更新到最新版（0.179.0）。0.178.0 起，未設定模型的符合資格帳號，新對話預設 Astra；要省用量可自選 Sol（教材建議）。GPT-5.6 Sol／Terra 的舊對話 12-23 起改用 6.2 Sol／6.1 Terra（<a href="https://learn.chatgpt.com/docs/changelog" target="_blank" rel="noopener noreferrer">更新紀錄</a>）。</p></Accordion>
<ModelReasoningTable model="官方建議多數 Codex 工作可先用 Sol，複雜工作用 Astra，小型重複任務用 Luna，視覺推理用 Terra。" reasoning="推理程度（Effort）是模型在一次任務中投入的思考程度。模型本身的能力也很重要，較強模型的 Low 可能比較弱模型的 High 更合適。" collaboration="如果問題能拆成互不干擾的調查工作，可交給多個子代理分頭調查，再整合結果。" />
</template>
