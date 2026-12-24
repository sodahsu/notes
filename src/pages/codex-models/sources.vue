<script setup>
import Disclosure from '../../components/ui/Disclosure.vue';
</script>
<template>
<ul>
  <li>0.178.0 起，沒設定過模型的符合資格帳號，新對話預設用 Astra；要省用量可自選 Sol（教材建議）。</li>
  <li>CLI 請更新到最新版（0.179.0）。</li>
  <li>GPT-5.6 Sol／Terra 的舊對話 12-23 起改用 6.2 Sol／6.1 Terra（<a class="underline" href="https://learn.chatgpt.com/docs/changelog" target="_blank" rel="noopener noreferrer">更新紀錄</a>）。</li>
</ul>
<p>派工建議不是官方 benchmark（效能評比），也不保證效能。</p>
<Disclosure title="官方來源連結與核對範圍"><ul class="list-disc space-y-3 pl-5 break-words"><li><a class="underline" href="https://learn.chatgpt.com/docs/models" target="_blank" rel="noopener noreferrer">Codex 模型與 CLI 版本</a></li><li><a class="underline" href="https://learn.chatgpt.com/docs/changelog" target="_blank" rel="noopener noreferrer">Codex 更新紀錄</a></li><li><a class="underline" href="https://developers.openai.com/api/docs/guides/model-selection" target="_blank" rel="noopener noreferrer">OpenAI Model selection</a></li><li><a class="underline" href="https://developers.openai.com/api/docs/guides/deployment-checklist" target="_blank" rel="noopener noreferrer">API reasoning effort 支援範圍</a></li><li><a class="underline" href="https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex" target="_blank" rel="noopener noreferrer">Work and Codex 模型可用性</a></li><li><a class="underline" href="https://openai.com/index/gpt-5-6/" target="_blank" rel="noopener noreferrer">GPT-5.6 發布：Max 與 Ultra</a></li><li><a class="underline" href="https://developers.openai.com/blog/maintaining-software-with-the-gpt-6-family" target="_blank" rel="noopener noreferrer">過時實驗稽核成本實測</a></li><li><a class="underline" href="https://openai.com/index/practical-guide-building-gpt-6/" target="_blank" rel="noopener noreferrer">GPT-6 model guide</a></li></ul><p class="text-note text-ink-2">2026-12-22 依官方文件與 CLI 更新紀錄核對。這不是帳號即時用量。</p><p class="text-note text-ink-2">Luna × UltraCode 沒有實測效能或節省額度的數據。</p></Disclosure>
</template>
