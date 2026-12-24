<script setup>
import SiteLink from '../../components/SiteLink.vue';
import Pic from './Pic.vue';
const files = [
  { name: '規則檔', what: '共同規則只寫一份', when: '每家 AI 開工都讀' },
  { name: '筆記', what: '決定、原因、踩過的坑', when: '開工讀目錄，用到才開' },
  { name: '交接檔', what: '做到哪、下一步、沒確定的', when: '換 AI、換電腦時寫' },
  { name: '固定做法', what: '會重複的步驟', when: '寫成 Skill 給 AI 看' },
];
</script>
<template>
  <Pic>
    <template #pic>
      <svg viewBox="0 0 320 286" role="img" aria-label="示意圖：四樣東西。規則檔：共同規則只寫一份，每家 AI 開工都讀。Obsidian 筆記：放決定、原因、踩過的坑，開工只讀目錄，用到哪篇再打開。交接檔：換 AI 或換電腦時寫做到哪、下一步、還沒確定的事。固定做法：會重複的步驟寫成 Skill 給 AI 看。" font-size="15" fill="#111">
        <g v-for="(file, i) in files" :key="file.name" :transform="`translate(0 ${i * 72})`">
          <path d="M4 4H80L96 20V66H4z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
          <text x="50" y="42" text-anchor="middle" font-weight="700">{{ file.name }}</text>
          <text x="112" y="28">{{ file.what }}</text>
          <text x="112" y="54" fill="#4a4a48">{{ file.when }}</text>
        </g>
      </svg>
    </template>
    <p>決定寫進檔案，不留在對話裡。規則檔越短越好，筆記放在 Obsidian。</p>
    <h4 class="font-bold">怎麼不寫亂</h4>
    <ul>
      <li>AI 只能直接寫指定的資料夾，其他要另開一份給我看過。</li>
      <li>筆記寫複查日期，過期先查再用。</li>
      <li>密碼和個資不寫進去。</li>
    </ul>
    <SiteLink class="inline-flex min-h-11 items-center underline" href="claude-guide.html#ch10">Skill 怎麼寫 →</SiteLink>
  </Pic>
</template>
