<script setup>
// 章節依 HUB-22 分四組；編號連續，只標在目錄。
const groups = [
  ['入門', [['why', 'Orca 能幫什麼'], ['quickstart', '第一次開始'], ['journey', '看一個任務如何完成'], ['crossroles', '依職能找用法']]],
  ['每天怎麼用', [['planning', '計畫與規格'], ['openspec', 'OpenSpec 同步'], ['designer', '設計師工作法'], ['frontend', '前端工程流程'], ['mobile', '手機與裝置測試']]],
  ['團隊協作', [['teamwork', '從需求到交付'], ['orchestration', '多 Agent 協作'], ['safety', '安全與權限']]],
  ['遇到問題查這裡', [['problems', '常見痛點'], ['watchdog', '心跳與故障處理'], ['reference', '名詞與指令速查']]],
];
const chapters = groups.flatMap(([, links]) => links.map(([id]) => id));
const entries = [['crossroles', '依職能找用法'], ['journey', '看一個任務如何完成'], ['problems', '我遇到問題，需要排查']];
</script>

<template>
  <div class="guide-intro hero">
    <div class="cta-row mt-6 grid gap-3 md:grid-cols-3">
      <a v-for="[id, label] in entries" :key="id" :href="'#' + id" class="flex min-h-14 items-center justify-between gap-2 border border-ink bg-surface px-4 font-bold">{{ label }} <span aria-hidden="true">→</span></a>
    </div>
  </div>

  <nav class="chapter-toc mt-6 mb-6" id="chapter-toc" aria-label="本頁目錄">
    <details class="lab-accordion" open>
      <summary>本頁目錄</summary>
      <div class="chapter-toc-groups grid gap-x-6 gap-y-4 md:grid-cols-2 lg:grid-cols-4">
        <div v-for="[title, links] in groups" :key="title" class="chapter-toc-group border-t border-ink pt-3">
          <p class="text-note font-bold text-ink-2">{{ title }}</p>
          <ul class="grid grid-cols-2 gap-x-4 md:grid-cols-1">
            <li v-for="[id, label] in links" :key="id"><a :href="'#' + id" :data-n="String(chapters.indexOf(id) + 1).padStart(2, '0')">{{ label }}</a></li>
          </ul>
        </div>
      </div>
    </details>
  </nav>
</template>
