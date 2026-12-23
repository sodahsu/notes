<script setup>
import ModelReasoningTable from '../../components/ModelReasoningTable.vue';
import Disclosure from '../../components/ui/Disclosure.vue';
import FlowMap from '../../components/FlowMap.vue';
import Icon from '../../components/Icon.vue';
</script>
<template>
<ModelReasoningTable class="mt-0!" model="選哪個 AI 來做。官方建議多數工作先用 Sol，複雜的用 Astra，小型重複的用 Luna，看圖判斷的用 Terra。" reasoning="要它想多久，也叫推理程度（Effort）。強的模型想一下，可能比弱的模型想很久更合適。" collaboration="要不要多個 AI 分頭做。工作能拆成互不干擾的幾份時才適合，最後再整合。" />
<p>先用 Medium 試一次。結果真的變好，才值得調高。</p>
<h3 id="ultra" class="mt-8 mb-4 scroll-mt-6 text-lead font-bold">什麼時候需要 Max 或 Ultra？</h3>
<p class="mb-4">Codex 的 Max 適合要反覆找原因的難題，Ultra 適合能分開調查的工作；簡單的小修改不需要 Ultra。</p>
<div class="mb-4 grid gap-4 md:grid-cols-2 md:gap-6"><div class="relative min-w-0 border border-ink bg-surface p-5 md:flex md:flex-col md:p-6"><Icon name="clock" class="absolute top-4 right-4 m-0!" /><strong class="block pr-14 text-lead font-bold">Max｜一個 AI 想更久</strong><FlowMap class="md:my-auto!" label="Max：同一個 AI 多試幾種解法，驗證和修正後給出結果" from="難題" :items="['一個 AI|多試再驗證']" to="結果" /></div><div class="min-w-0 border border-ink bg-surface p-5 md:p-6"><strong class="block text-lead font-bold">Ultra｜多個 AI 分頭做</strong><FlowMap label="Ultra：一個 AI 把工作分給幾個 AI，各查一部分，最後再整合結果" from="分派|AI" :items="['AI 查甲','AI 查乙','AI 查丙']" to="整合|結果" /></div></div>
<Disclosure title="各推理程度與成本實測"><p>記下有沒有完成、重做幾次、花了多少時間和額度。</p><ul>
  <li>Max 也可搭配子代理。</li>
  <li>Ultra 在 GPT-5.6 公布時的預設為四個代理，並非所有版本固定數量。</li>
  <li>GPT-6.3 Astra 另有 Persistent 模式，可分階段做完長任務，但可能明顯增加用量；CLI 用 /persistent 開關（<a href="https://learn.chatgpt.com/docs/long-running-work" target="_blank" rel="noopener noreferrer">官方說明</a>）。</li>
</ul><p>Ultra 不等於 Ultrafast；前者重點是推理與多代理協作，後者是速度／服務層級。</p><div class="lab-table" tabindex="0" role="region" aria-label="推理程度比較表"><span class="table-scroll-hint">← 左右滑動查看表格 →</span><table class="w-full text-left"><thead><tr><th>等級</th><th>適用情境</th><th>相對投入</th></tr></thead><tbody><tr><td data-label="等級">None</td><td data-label="適用情境">部分模型的最輕量任務</td><td data-label="相對投入">依支援而定</td></tr><tr><td data-label="等級">Low</td><td data-label="適用情境">切版、明確局部修改、格式整理</td><td data-label="相對投入">低</td></tr><tr><td data-label="等級">Medium</td><td data-label="適用情境">一般功能開發、除錯</td><td data-label="相對投入">均衡</td></tr><tr><td data-label="等級">High</td><td data-label="適用情境">複雜功能、審查</td><td data-label="相對投入">較高</td></tr><tr><td data-label="等級">Extra High / xhigh</td><td data-label="適用情境">跨模組除錯、深入驗證</td><td data-label="相對投入">高</td></tr><tr><td data-label="等級">Max</td><td data-label="適用情境">棘手問題、架構權衡</td><td data-label="相對投入">最高單次推理投入</td></tr><tr><td data-label="等級">Ultra</td><td data-label="適用情境">適合拆解為平行子任務的複雜工作</td><td data-label="相對投入">可能極高</td></tr></tbody></table></div><ul>
  <li>API 文件中，GPT-6.3 Astra、GPT-6.2 Astra、Sol、GPT-6.1 Terra 與 GPT-6 Luna 都支援 Low 至 Max；Terra、Luna 另支援 None。</li>
  <li>桌面版與 ChatGPT 介面把 Low 顯示成 Light。</li>
  <li>若看不到 Max 或 Ultra，要先到設定打開。</li>
  <li>Codex 介面實際顯示的選項可能不同，在 CLI 用 /model 再選「More reasoning…」查看。</li>
</ul><h3 id="cost" class="scroll-mt-6 pt-4 text-lead font-bold">成本與有效成果</h3><p>OpenAI 曾公布一項過時實驗稽核案例，涵蓋 6,000 多個檔案、100 萬行以上程式碼。</p>
<p>以下是舊版模型（GPT-6 Astra、GPT-6.1 Sol）在該特定任務的 API 實測，不含 GPT-6.3 Astra，也不是訂閱額度的固定比例。</p><div class="lab-table" tabindex="0" role="region" aria-label="官方歷史實測成本"><span class="table-scroll-hint">← 左右滑動查看表格 →</span><table class="w-full text-left"><thead><tr><th>模型／推理</th><th class="num">有效發現</th><th class="num">每項發現 API 成本</th></tr></thead><tbody><tr><td data-label="模型／推理">GPT-6 Astra Ultra</td><td class="num" data-label="有效發現">142</td><td class="num" data-label="每項發現 API 成本">US$0.77</td></tr><tr><td data-label="模型／推理">GPT-6.1 Sol Ultra</td><td class="num" data-label="有效發現">131</td><td class="num" data-label="每項發現 API 成本">US$0.12</td></tr><tr><td data-label="模型／推理">GPT-6.1 Sol Medium</td><td class="num" data-label="有效發現">86</td><td class="num" data-label="每項發現 API 成本">US$0.06</td></tr></tbody></table></div></Disclosure>
</template>
