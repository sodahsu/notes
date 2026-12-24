<script setup>
import ModelReasoningTable from '../../components/ModelReasoningTable.vue';
import Disclosure from '../../components/ui/Disclosure.vue';
import PicRow from './PicRow.vue';
import Ladder from './Ladder.vue';
import UltraPic from './UltraPic.vue';
import CostPic from './CostPic.vue';
</script>
<template>
<ModelReasoningTable class="mt-0!" model="選哪個 AI 來做。官方建議多數工作先用 Sol，複雜的用 Astra，小型重複的用 Luna，看圖判斷的用 Terra。" reasoning="要它想多久，也叫推理程度（Effort）。強的模型想一下，可能比弱的模型想很久更合適。" collaboration="要不要多個 AI 分頭做。工作能拆成互不干擾的幾份時才適合，最後再整合。" />
<h3 id="ultra" class="mt-8 mb-4 scroll-mt-6 text-lead font-bold">什麼時候需要 Max 或 Ultra？</h3>
<PicRow>
<template #pic><Ladder /></template>
<p>Codex 的 Max 是一個 AI 想更久，適合要反覆找原因的難題。</p>
<p>記下有沒有完成、重做幾次、花了多少時間和額度。</p>
</PicRow>
<PicRow class="mt-8">
<template #pic><UltraPic /></template>
<p>Ultra 適合能分開調查、可拆成平行子任務的複雜工作；簡單的小修改不需要。</p>
<p>Ultra 不等於 Ultrafast；前者重點是推理與多代理協作，後者是速度／服務層級。</p>
</PicRow>
<Disclosure title="各推理程度與成本實測"><div class="md:[&>ul]:columns-2 md:[&>ul]:gap-x-10 md:[&_li]:break-inside-avoid md:[&_li]:mb-3">
<ul>
  <li>Max 也可搭配子代理。</li>
  <li>Ultra 在 GPT-5.6 公布時的預設為四個代理，並非所有版本固定數量。</li>
  <li>GPT-6.3 Astra 另有 Persistent 模式，可分階段做完長任務，但可能明顯增加用量；CLI 用 /persistent 開關（<a href="https://learn.chatgpt.com/docs/long-running-work" target="_blank" rel="noopener noreferrer">官方說明</a>）。</li>

  <li>API 文件中，GPT-6.3 Astra、GPT-6.2 Astra、Sol、GPT-6.1 Terra 與 GPT-6 Luna 都支援 Low 至 Max；Terra、Luna 另支援 None。</li>
  <li>桌面版與 ChatGPT 介面把 Low 顯示成 Light。</li>
  <li>若看不到 Max 或 Ultra，要先到設定打開。</li>
  <li>Codex 介面實際顯示的選項可能不同，在 CLI 用 /model 再選「More reasoning…」查看。</li>
</ul>
</div><h3 id="cost" class="scroll-mt-6 pt-4 text-lead font-bold">成本與有效成果</h3><PicRow>
<template #pic><CostPic /></template>
<p>OpenAI 曾公布一項過時實驗稽核案例，涵蓋 6,000 多個檔案、100 萬行以上程式碼。</p>
<p>圖裡是舊版模型（GPT-6 Astra、GPT-6.1 Sol）在該特定任務的 API 實測，不含 GPT-6.3 Astra，也不是訂閱額度的固定比例。</p>
</PicRow></Disclosure>
</template>
